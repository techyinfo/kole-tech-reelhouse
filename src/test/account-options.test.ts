import { describe, expect, it } from "vitest";
import { passwordChangeError } from "@/lib/account-options";

describe("Account password changes", () => {
  it("requires at least eight characters", () => {
    expect(passwordChangeError("short", "short")).toBe("Use at least 8 characters for your new password.");
    expect(passwordChangeError("eight123", "eight123")).toBeNull();
  });
  it("requires matching confirmation", () => {
    expect(passwordChangeError("eight123", "different")).toBe("Passwords don’t match.");
  });
});