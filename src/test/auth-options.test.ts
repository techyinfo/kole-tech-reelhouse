import { describe, expect, it } from "vitest";
import { signInLinkOptions } from "@/lib/auth-options";

describe("Email-link sign-in", () => {
  it("requires an existing account instead of silently registering a visitor", () => {
    expect(signInLinkOptions("https://techelodeon.dev").shouldCreateUser).toBe(false);
  });
  it("returns to the public account screen on the requesting site", () => {
    expect(signInLinkOptions("https://techelodeon.dev").emailRedirectTo).toBe("https://techelodeon.dev/auth");
  });
});