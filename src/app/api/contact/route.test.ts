import { beforeEach, describe, expect, it, vi } from "vitest";

// Replace nodemailer so tests never send real mail; sendMail records each call.
const sendMail = vi.hoisted(() => vi.fn());
vi.mock("nodemailer", () => ({ default: { createTransport: () => ({ sendMail }) } }));

import { POST } from "./route";

const valid = { name: "Ann", email: "ann@example.com", message: "Hello, I'd like to talk about a role." };

// Each test uses its own IP because the rate limit is shared module state.
function post(body: unknown, ip: string) {
  return POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": ip },
      body: JSON.stringify(body),
    }),
  );
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    sendMail.mockReset();
    vi.stubEnv("SMTP_HOST", "smtp.test");
    vi.stubEnv("SMTP_USER", "me@test");
    vi.stubEnv("SMTP_PASS", "secret");
  });

  it("rejects a bad email with 422 and a field error", async () => {
    const res = await post({ ...valid, email: "not-an-email" }, "10.0.0.1");
    expect(res.status).toBe(422);
    expect((await res.json()).fields.email).toBeDefined();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("rejects JSON that is not an object with 400 instead of crashing", async () => {
    for (const body of [null, "hi", [1, 2]]) {
      expect((await post(body, "10.0.0.7")).status).toBe(400);
    }
  });

  it("answers ok to the honeypot but sends nothing", async () => {
    const res = await post({ ...valid, hp_7f3: "bot" }, "10.0.0.2");
    expect(res.status).toBe(200);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("still delivers a message whose browser filled a 'company' field", async () => {
    const res = await post({ ...valid, company: "Acme" }, "10.0.0.3");
    expect(res.status).toBe(200);
    expect(sendMail).toHaveBeenCalledOnce();
  });

  it("sends a valid message once, with Reply-To set to the visitor", async () => {
    const res = await post(valid, "10.0.0.4");
    expect(res.status).toBe(200);
    expect(sendMail).toHaveBeenCalledOnce();
    expect(sendMail.mock.calls[0][0].replyTo.address).toBe(valid.email);
  });

  it("returns 429 on the 6th message from one address, even with a faked first forwarded IP", async () => {
    const statuses = [];
    for (let i = 0; i < 6; i++) {
      statuses.push((await post(valid, `198.51.100.${i}, 10.0.0.5`)).status);
    }
    expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);
    expect((await post(valid, "10.0.0.6")).status).toBe(200);
  });
});
