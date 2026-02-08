import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock @supabase/supabase-js before importing the module
const mockCreateClient = vi.fn().mockReturnValue({
  auth: { getUser: vi.fn() },
  from: vi.fn(),
});

vi.mock("@supabase/supabase-js", () => ({
  createClient: mockCreateClient,
}));

describe("lib/supabase", () => {
  beforeEach(() => {
    vi.resetModules();
    mockCreateClient.mockClear();
  });

  it("exports a supabase client", async () => {
    const mod = await import("@/lib/supabase");
    expect(mod.supabase).toBeDefined();
  });

  it("creates client with placeholder when env vars are missing", async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    await import("@/lib/supabase");

    expect(mockCreateClient).toHaveBeenCalledWith(
      "https://placeholder.supabase.co",
      "placeholder-key"
    );
  });

  it("exports isAdmin as a function", async () => {
    const mod = await import("@/lib/supabase");
    expect(typeof mod.isAdmin).toBe("function");
  });

  it("exports getCurrentUser as a function", async () => {
    const mod = await import("@/lib/supabase");
    expect(typeof mod.getCurrentUser).toBe("function");
  });
});
