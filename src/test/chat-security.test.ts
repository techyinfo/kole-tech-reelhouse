import { beforeEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ getUser: vi.fn(), from: vi.fn(), stream: vi.fn() }));
vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({ auth: { getUser: mocks.getUser }, from: mocks.from }),
}));
vi.mock("@lovable.dev/ai-gateway", () => ({
  streamResponse: mocks.stream,
  GatewayError: class extends Error {},
}));
import { chatResponse } from "@/lib/chat.server";
describe("Private AI access", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env["SUPABASE_URL"] = "https://test.invalid";
    process.env["SUPABASE_PUBLISHABLE_KEY"] = "publishable-test";
    mocks.getUser.mockResolvedValue({ data: { user: { id: "owner" } }, error: null });
  });
  it("blocks signed-out visitors before any model call", async () => {
    const response = await chatResponse(
      new Request("http://localhost/api/chat", { method: "POST", body: "{}" }),
    );
    expect(response.status).toBe(401);
    expect(mocks.stream).not.toHaveBeenCalled();
  });
  it("rejects invalid sessions", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: null }, error: new Error("Invalid") });
    const response = await chatResponse(
      new Request("http://localhost/api/chat", {
        method: "POST",
        headers: { authorization: "Bearer invalid" },
        body: "{}",
      }),
    );
    expect(response.status).toBe(401);
    expect(mocks.from).not.toHaveBeenCalled();
  });
  it("cannot generate in a chat outside the signed-in account", async () => {
    const query = {
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
    };
    mocks.from.mockReturnValue(query);
    const response = await chatResponse(
      new Request("http://localhost/api/chat", {
        method: "POST",
        headers: { authorization: "Bearer test" },
        body: JSON.stringify({
          threadId: "00000000-0000-4000-8000-000000000001",
          requestId: "00000000-0000-4000-8000-000000000002",
          text: "Build a game",
          webSearch: true,
        }),
      }),
    );
    expect(response.status).toBe(404);
    expect(query.eq).toHaveBeenCalledWith("user_id", "owner");
    expect(mocks.stream).not.toHaveBeenCalled();
  });
});
