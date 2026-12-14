import { beforeEach, describe, expect, it, vi } from "vitest";

const sendContactEmail = vi.fn();
vi.mock("@/lib/email", () => ({ sendContactEmail: (...args: unknown[]) => sendContactEmail(...args) }));

let ipCounter = 0;
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-forwarded-for": `198.51.100.${ipCounter}`, "user-agent": "vitest" }),
}));

const { submitContact } = await import("@/app/contact/actions");

function form(overrides: Record<string, string> = {}) {
  const fd = new FormData();
  const values: Record<string, string> = {
    name: "Ada Lovelace",
    email: "ada@example.com",
    company: "",
    topic: "Support role",
    message: "I'd like to talk about a technical support position.",
    website: "",
    startedAt: String(Date.now() - 10_000),
    ...overrides,
  };
  for (const [k, v] of Object.entries(values)) fd.set(k, v);
  return fd;
}

describe("submitContact", () => {
  beforeEach(() => {
    ipCounter++;
    sendContactEmail.mockReset().mockResolvedValue({ ok: true });
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("sends a valid message", async () => {
    const res = await submitContact({ status: "idle" }, form());
    expect(res.status).toBe("success");
    expect(sendContactEmail).toHaveBeenCalledOnce();
  });

  it("silently drops honeypot submissions without sending", async () => {
    const res = await submitContact({ status: "idle" }, form({ website: "http://spam.example" }));
    expect(res.status).toBe("success");
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("rejects forms submitted too quickly or without a timestamp", async () => {
    expect((await submitContact({ status: "idle" }, form({ startedAt: String(Date.now()) }))).status).toBe("error");
    expect((await submitContact({ status: "idle" }, form({ startedAt: "" }))).status).toBe("error");
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("returns field errors for invalid input", async () => {
    const res = await submitContact({ status: "idle" }, form({ email: "nope" }));
    expect(res).toMatchObject({ status: "error", fieldErrors: { email: "Please enter a valid email address." } });
  });

  it("rate limits repeated submissions from one IP", async () => {
    const results = [];
    for (let i = 0; i < 6; i++) results.push((await submitContact({ status: "idle" }, form())).status);
    expect(results.slice(0, 5)).toEqual(Array(5).fill("success"));
    expect(results[5]).toBe("error");
  });

  it("never leaks provider errors to the client", async () => {
    sendContactEmail.mockResolvedValue({ ok: false, reason: "provider_error" });
    const res = await submitContact({ status: "idle" }, form());
    expect(res.status).toBe("error");
    if (res.status === "error") expect(res.message).not.toMatch(/resend|api|key|422/i);

    sendContactEmail.mockRejectedValue(new Error("secret internal detail"));
    const res2 = await submitContact({ status: "idle" }, form());
    if (res2.status === "error") expect(res2.message).not.toContain("secret");
  });
});
