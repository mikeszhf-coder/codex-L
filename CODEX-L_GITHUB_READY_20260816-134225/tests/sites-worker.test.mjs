import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";
import worker from "../worker/index.js";

test("serves existing static assets without a fallback", async () => {
  const calls = [];
  const response = await worker.fetch(new Request("https://example.test/assets/app.js"), {
    ASSETS: {
      fetch: async (request) => {
        calls.push(new URL(request.url).pathname);
        return new Response("asset", { status: 200 });
      },
    },
  });

  assert.equal(response.status, 200);
  assert.deepEqual(calls, ["/assets/app.js"]);
});

test("falls back to index.html for an unknown app route", async () => {
  const calls = [];
  const response = await worker.fetch(
    new Request("https://example.test/flow/step-two?source=share", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async (request) => {
          const url = new URL(request.url);
          calls.push(url.pathname + url.search);
          return new Response(url.pathname === "/index.html" ? "app" : "missing", {
            status: url.pathname === "/index.html" ? 200 : 404,
          });
        },
      },
    },
  );

  assert.equal(response.status, 200);
  assert.deepEqual(calls, ["/flow/step-two?source=share", "/index.html"]);
});

test("does not turn missing API or write requests into the app shell", async () => {
  for (const request of [
    new Request("https://example.test/api/missing", { headers: { accept: "application/json" } }),
    new Request("https://example.test/flow", { method: "POST", headers: { accept: "text/html" } }),
  ]) {
    let calls = 0;
    const response = await worker.fetch(request, {
      ASSETS: {
        fetch: async () => {
          calls += 1;
          return new Response("missing", { status: 404 });
        },
      },
    });

    assert.equal(response.status, 404);
    assert.equal(calls, 1);
  }
});

test("validates required inquiry fields before delivery", async () => {
  const response = await worker.fetch(new Request("https://example.test/api/inquiry", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "", email: "invalid", phone: "12", startedAt: Date.now() - 3000 }),
  }), {});

  assert.equal(response.status, 422);
  const result = await response.json();
  assert.deepEqual(Object.keys(result.fields).sort(), ["email", "name", "phone"]);
});

test("reports a clear error when inquiry email delivery is not configured", async () => {
  const response = await worker.fetch(new Request("https://example.test/api/inquiry", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "Tracy", email: "tracy@example.com", phone: "+86 158 1866 9741", startedAt: Date.now() - 3000 }),
  }), {});

  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /not configured/i);
});

test("delivers a valid inquiry through the configured email provider", { concurrency: false }, async () => {
  const originalFetch = globalThis.fetch;
  let outbound;
  globalThis.fetch = async (url, options) => {
    outbound = { url, options };
    return new Response(JSON.stringify({ id: "email_123" }), { status: 200 });
  };
  try {
    const response = await worker.fetch(new Request("https://example.test/api/inquiry", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Buyer Name", email: "buyer@example.com", phone: "+1 202 555 0123",
        company: "Buyer Co", country: "United States", productInterest: "mechanical-watches", estimatedQuantity: "500 pieces",
        message: "Please quote our private-label project.", startedAt: Date.now() - 3000,
      }),
    }), { RESEND_API_KEY: "test-key", INQUIRY_FROM_EMAIL: "Website <inquiry@example.com>" });

    assert.equal(response.status, 201);
    assert.equal(outbound.url, "https://api.resend.com/emails");
    const payload = JSON.parse(outbound.options.body);
    assert.deepEqual(payload.to, ["tracy@szhfwatch.com"]);
    assert.equal(payload.reply_to, "buyer@example.com");
    assert.match(payload.html, /Estimated Quantity/);
    assert.match(payload.html, /500 pieces/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("emits the files required by Sites packaging", async () => {
  await access(new URL("../dist/client/index.html", import.meta.url));
  await access(new URL("../dist/server/index.js", import.meta.url));
  await access(new URL("../dist/.openai/hosting.json", import.meta.url));
});
