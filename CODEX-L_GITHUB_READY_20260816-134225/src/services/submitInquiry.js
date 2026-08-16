export async function submitInquiry(payload) {
  if (import.meta.env.DEV) {
    throw new Error("Email delivery is not connected in the local preview. Please use email or WhatsApp, or test after configuring the production email service.");
  }

  const response = await fetch("/api/inquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "We could not submit your inquiry. Please try again.");
  return result;
}
