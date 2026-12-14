import { afterEach, describe, expect, it, vi } from "vitest";
import {
  MemoryApplicationStore,
  setApplicationStoreForTest,
} from "@/lib/applications/store";
import { PATCH } from "./route";

vi.mock("@/lib/admin/request-auth", () => ({
  requireAdminSession: vi.fn(async () => ({ ok: true as const })),
}));

afterEach(() => {
  setApplicationStoreForTest(undefined);
  vi.clearAllMocks();
});

describe("PATCH /api/admin/applications/[id]", () => {
  it("未認証は拒否する（モック差し替え）", async () => {
    const { requireAdminSession } = await import("@/lib/admin/request-auth");
    vi.mocked(requireAdminSession).mockResolvedValueOnce({
      ok: false,
      status: 401,
      message: "認証が必要です",
    });

    const res = await PATCH(
      new Request("http://localhost/api/admin/applications/x", {
        method: "PATCH",
        body: JSON.stringify({ action: "approve" }),
      }),
      { params: Promise.resolve({ id: "x" }) },
    );
    expect(res.status).toBe(401);
  });

  it("承認 API が状態を更新する", async () => {
    const store = new MemoryApplicationStore();
    setApplicationStoreForTest(store);
    const created = await store.create({
      name: "API承認",
      prefectureCode: "13",
      platforms: ["youtube"],
      presences: [
        { platform: "youtube", url: "https://www.youtube.com/@api-approve" },
      ],
      tags: [],
      localTags: [],
      introduction: "東京",
    });

    const res = await PATCH(
      new Request(`http://localhost/api/admin/applications/${created.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "approve" }),
      }),
      { params: Promise.resolve({ id: created.id }) },
    );
    expect(res.status).toBe(200);
    const json = (await res.json()) as {
      ok: boolean;
      application: { status: string };
    };
    expect(json.ok).toBe(true);
    expect(json.application.status).toBe("published");
  });
});
