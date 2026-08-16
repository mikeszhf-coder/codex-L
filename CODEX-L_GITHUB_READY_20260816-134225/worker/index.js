const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9\s().-]{7,24}$/;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

function clean(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
}

async function verifyTurnstile(token, request, secret) {
  if (!secret) return true;
  if (!token) return false;
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip) form.append("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
  const result = await response.json();
  return result.success === true;
}

async function handleInquiry(request, env) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 20_000) return json({ error: "The inquiry is too large." }, 413);

  let input;
  try {
    input = await request.json();
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  if (clean(input.website, 200)) return json({ ok: true });
  const startedAt = Number(input.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 1500 || Date.now() - startedAt > 86_400_000) {
    return json({ error: "Please refresh the page and try again." }, 400);
  }

  const inquiry = {
    name: clean(input.name, 100),
    email: clean(input.email, 200),
    phone: clean(input.phone, 40),
    company: clean(input.company, 120),
    country: clean(input.country, 100),
    productInterest: clean(input.productInterest || input.productRequirement, 120),
    estimatedQuantity: clean(input.estimatedQuantity, 80),
    message: clean(input.message, 2000),
  };
  const fieldErrors = {};
  if (!inquiry.name) fieldErrors.name = "Name is required.";
  if (!EMAIL_PATTERN.test(inquiry.email)) fieldErrors.email = "A valid email is required.";
  if (!PHONE_PATTERN.test(inquiry.phone) || inquiry.phone.replace(/\D/g, "").length < 7) fieldErrors.phone = "A valid international phone number is required.";
  if (Object.keys(fieldErrors).length) return json({ error: "Please check the required fields.", fields: fieldErrors }, 422);

  const turnstileValid = await verifyTurnstile(clean(input.turnstileToken, 2048), request, env.TURNSTILE_SECRET_KEY);
  if (!turnstileValid) return json({ error: "Spam verification failed. Please try again." }, 403);

  if (!env.RESEND_API_KEY || !env.INQUIRY_FROM_EMAIL) {
    return json({ error: "Email delivery is not configured. Please contact tracy@szhfwatch.com directly." }, 503);
  }

  const recipient = env.INQUIRY_TO_EMAIL || "tracy@szhfwatch.com";
  const rows = [
    ["Name", inquiry.name], ["Email", inquiry.email], ["Phone / WhatsApp", inquiry.phone],
    ["Company", inquiry.company || "Not provided"], ["Country / Region", inquiry.country || "Not provided"],
    ["Product Interest", inquiry.productInterest || "Not provided"],
    ["Estimated Quantity", inquiry.estimatedQuantity || "Not provided"], ["Message", inquiry.message || "Not provided"],
  ];
  const html = `<div style="font-family:Arial,sans-serif;color:#171717;max-width:680px"><h1 style="font-size:24px">New B2B inquiry</h1><p style="color:#555">Submitted from the Forever Time website.</p><table style="width:100%;border-collapse:collapse">${rows.map(([label, value]) => `<tr><td style="width:170px;padding:10px;border-bottom:1px solid #ddd;color:#666">${escapeHtml(label)}</td><td style="padding:10px;border-bottom:1px solid #ddd">${escapeHtml(value)}</td></tr>`).join("")}</table></div>`;
  const delivery = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.INQUIRY_FROM_EMAIL,
      to: [recipient],
      reply_to: inquiry.email,
      subject: `New watch inquiry${inquiry.company ? ` — ${inquiry.company}` : ""}`,
      html,
    }),
  });

  if (!delivery.ok) {
    console.error("Inquiry email delivery failed", delivery.status, await delivery.text());
    return json({ error: "We could not send your inquiry. Please try again or email us directly." }, 502);
  }
  return json({ ok: true }, 201);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/inquiry") {
      if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);
      return handleInquiry(request, env);
    }

    const response = await env.ASSETS.fetch(request);
    const acceptsHtml = request.headers.get("accept")?.includes("text/html");

    if (response.status !== 404 || !acceptsHtml || !["GET", "HEAD"].includes(request.method)) {
      return response;
    }

    const indexUrl = new URL(request.url);
    indexUrl.pathname = "/index.html";
    indexUrl.search = "";
    return env.ASSETS.fetch(new Request(indexUrl, request));
  },
};
