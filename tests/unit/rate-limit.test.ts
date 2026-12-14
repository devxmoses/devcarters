import { describe, expect, it } from "vitest";
import { createRateLimiter } from "@/lib/rate-limit";

describe("createRateLimiter", () => {
  it("allows up to the limit within the window, then blocks", () => {
    const check = createRateLimiter({ limit: 3, windowMs: 60_000 });
    const t = 1_000_000;
    expect(check("ip", t).ok).toBe(true);
    expect(check("ip", t + 1).ok).toBe(true);
    expect(check("ip", t + 2).ok).toBe(true);
    const blocked = check("ip", t + 3);
    expect(blocked.ok).toBe(false);
    if (!blocked.ok) expect(blocked.retryAfterSeconds).toBe(60);
  });

  it("tracks keys independently", () => {
    const check = createRateLimiter({ limit: 1, windowMs: 60_000 });
    expect(check("a", 0).ok).toBe(true);
    expect(check("b", 0).ok).toBe(true);
    expect(check("a", 1).ok).toBe(false);
  });

  it("allows again once old hits leave the window", () => {
    const check = createRateLimiter({ limit: 2, windowMs: 1_000 });
    expect(check("ip", 0).ok).toBe(true);
    expect(check("ip", 500).ok).toBe(true);
    expect(check("ip", 900).ok).toBe(false);
    expect(check("ip", 1_001).ok).toBe(true);
  });
});
