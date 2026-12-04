import nodemailer from "nodemailer";
import { site } from "@/data/site";

const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort in-memory rate limit: 5 messages per IP per 10 minutes.
// On serverless hosts each instance keeps its own window, which is fine for a portfolio.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  // Drop IPs whose window has expired so the map only holds the last 10 minutes of senders.
  for (const [key, times] of hits) {
    if (now - times[times.length - 1] >= WINDOW_MS) hits.delete(key);
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

// Clients can send any X-Forwarded-For they like, but each proxy appends the address it actually
// saw, so the LAST entry is the real client (Vercel, nginx, Caddy). The first entry is spoofable.
// shortcut: behind two proxies (e.g. Cloudflare -> nginx) every visitor shares one limit.
function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",").map((s) => s.trim()).filter(Boolean);
  return forwarded?.at(-1) || request.headers.get("x-real-ip")?.trim() || "unknown";
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

function field(body: Record<string, unknown>, key: string) {
  const v = body[key];
  return typeof v === "string" ? v.trim() : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  // Valid JSON can still be null, a string or an array; only a plain object has our fields.
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success for bots.
  if (field(body, "hp_7f3")) {
    console.warn("Contact form: honeypot filled, message dropped.");
    return Response.json({ ok: true });
  }

  const name = field(body, "name");
  const email = field(body, "email");
  const subject = field(body, "subject") || "New message from your portfolio";
  const message = field(body, "message");

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please enter your name.";
  else if (name.length > LIMITS.name) errors.name = "Name is too long.";
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email) errors.email = "Please enter a valid email address.";
  if (subject.length > LIMITS.subject) errors.subject = "Subject is too long.";
  if (message.length < 10) errors.message = "Please write at least a couple of sentences.";
  else if (message.length > LIMITS.message) errors.message = `Please keep it under ${LIMITS.message} characters.`;
  if (Object.keys(errors).length) {
    return Response.json({ error: "Please fix the highlighted fields.", fields: errors }, { status: 422 });
  }

  if (rateLimited(clientIp(request))) {
    return Response.json(
      { error: "Too many messages in a short time. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Contact form: SMTP_HOST, SMTP_USER and SMTP_PASS must be set.");
    return Response.json(
      { error: `The contact form isn't configured yet. Please email ${site.email} directly.` },
      { status: 503 },
    );
  }

  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const cleanSubject = subject.replace(/[\r\n]+/g, " ");

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.CONTACT_FROM_EMAIL || SMTP_USER}>`,
      to,
      replyTo: { name: name.replace(/[\r\n"]+/g, " "), address: email },
      subject: `[Portfolio] ${cleanSubject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<div style="font-family:system-ui,sans-serif;line-height:1.6;color:#0f172a">
        <p style="margin:0 0 4px"><strong>${escapeHtml(name)}</strong> &lt;${escapeHtml(email)}&gt;</p>
        <p style="margin:0 0 16px;color:#64748b">${escapeHtml(cleanSubject)}</p>
        <div style="white-space:pre-wrap;border-left:3px solid #6366f1;padding-left:12px">${escapeHtml(message)}</div>
        <p style="margin-top:24px;font-size:12px;color:#94a3b8">Sent from the contact form on your portfolio. Reply to this email to answer ${escapeHtml(name)} directly.</p>
      </div>`,
    });
  } catch (err) {
    console.error("Contact form: sending failed", err);
    return Response.json(
      { error: `Sorry, the message couldn't be sent. Please email ${site.email} directly.` },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
