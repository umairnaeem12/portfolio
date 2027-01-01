const LIMITS = { name: 100, email: 200, topic: 100, message: 5000 };
const MAX_BODY = 30000;
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

const reply = (status, body, headers) => Response.json(body, { status, headers });

const readFields = (body) => {
  const fields = {};
  for (const [field, limit] of Object.entries(LIMITS)) {
    const value = body?.[field];
    if (typeof value !== "string" || !value.trim() || value.length > limit) return null;
    fields[field] = value.trim();
  }
  // These go into the subject, which has to stay on one line.
  fields.name = fields.name.replace(/\s+/g, " ");
  fields.topic = fields.topic.replace(/\s+/g, " ");
  return EMAIL.test(fields.email) ? fields : null;
};

// The same message always gets the same key, so "Try again" after a timeout can't send it twice.
const messageKey = async (fields) => {
  const bytes = new TextEncoder().encode(JSON.stringify(fields));
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
};

const sendEmail = async (fields, env) => {
  const { name, email, topic, message } = fields;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": await messageKey(fields),
    },
    body: JSON.stringify({
      from: env.MAIL_FROM,
      to: env.MAIL_TO,
      reply_to: email,
      subject: `${topic}: message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Resend answered ${response.status}: ${await response.text()}`);
};

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    if (!env.ALLOWED_ORIGINS.split(",").includes(origin)) return reply(403, { error: "origin_not_allowed" });

    const cors = { "Access-Control-Allow-Origin": origin, Vary: "Origin" };
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          ...cors,
          "Access-Control-Allow-Methods": "POST",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
        },
      });
    }
    if (request.method !== "POST") return reply(405, { error: "method_not_allowed" }, { ...cors, Allow: "POST" });

    const visitor = request.headers.get("CF-Connecting-IP") ?? "unknown";
    const allowed =
      (await env.PER_VISITOR.limit({ key: visitor })).success && (await env.OVERALL.limit({ key: "all" })).success;
    if (!allowed) return reply(429, { error: "too_many_messages" }, cors);

    const text = await request.text();
    if (text.length > MAX_BODY) return reply(413, { error: "too_large" }, cors);

    let body;
    try {
      body = JSON.parse(text);
    } catch {
      return reply(400, { error: "invalid_message" }, cors);
    }

    // People can't see this field. An error keeps the direct email link on screen if autofill ever fills it.
    if (body?.website) return reply(400, { error: "invalid_message" }, cors);

    const fields = readFields(body);
    if (!fields) return reply(400, { error: "invalid_message" }, cors);

    if (!env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not set");
      return reply(503, { error: "not_configured" }, cors);
    }

    try {
      await sendEmail(fields, env);
    } catch (error) {
      console.error(error.message);
      return reply(502, { error: "not_sent" }, cors);
    }
    return reply(200, { ok: true }, cors);
  },
};
