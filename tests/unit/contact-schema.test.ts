import { describe, expect, it } from "vitest";
import { contactSchema, firstErrors } from "@/lib/contact-schema";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "Analytical Engines",
  topic: "Full-time role",
  message: "We are hiring a backend engineer and would like to talk.",
};

describe("contactSchema", () => {
  it("accepts a valid message and trims whitespace", () => {
    const r = contactSchema.safeParse({ ...valid, name: "  Ada Lovelace  " });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.name).toBe("Ada Lovelace");
  });

  it("treats company as optional", () => {
    const r = contactSchema.safeParse({ ...valid, company: undefined });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.company).toBe("");
  });

  it.each([
    ["name", { name: "A" }, "Please enter your name."],
    ["email", { email: "not-an-email" }, "Please enter a valid email address."],
    ["email", { email: "" }, "Please enter your email address."],
    ["topic", { topic: "Spam offer" }, "Please choose a topic."],
    ["message", { message: "too short" }, "Please write at least 20 characters so I can help."],
    ["message", { message: "x".repeat(5001) }, "Please keep your message under 5,000 characters."],
  ])("rejects an invalid %s with a human message", (field, patch, msg) => {
    const r = contactSchema.safeParse({ ...valid, ...patch });
    expect(r.success).toBe(false);
    if (!r.success) expect(firstErrors(r.error)[field as keyof typeof valid]).toBe(msg);
  });

  it("returns only the first error per field", () => {
    const r = contactSchema.safeParse({ ...valid, email: "" });
    expect(r.success).toBe(false);
    if (!r.success) expect(Object.keys(firstErrors(r.error))).toEqual(["email"]);
  });
});
