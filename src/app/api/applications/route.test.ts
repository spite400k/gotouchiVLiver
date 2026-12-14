import { afterEach, describe, expect, it } from "vitest";
import {
  MemoryApplicationStore,
  setApplicationStoreForTest,
} from "@/lib/applications/store";
import { POST } from "./route";

function makeRequest(body: unknown) {
  return new Request("http://localhost/api/applications", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/applications", () => {
  afterEach(() => {
    setApplicationStoreForTest(undefined);
  });

  it("妥当な申請を pending で保存する", async () => {
    setApplicationStoreForTest(new MemoryApplicationStore());
    const res = await POST(
      makeRequest({
        name: "APIテスト",
        prefectureCode: "40",
        introduction: "福岡で活動",
        localTags: ["祭り"],
        presences: [
          {
            platform: "mixch",
            url: "https://mixch.tv/u/demo",
          },
        ],
      }),
    );
    expect(res.status).toBe(201);
    const json = (await res.json()) as {
      ok: boolean;
      status: string;
      id: string;
    };
    expect(json.ok).toBe(true);
    expect(json.status).toBe("pending");
    expect(json.id).toMatch(/^app-/);
  });

  it("バリデーションエラーを 400 で返す", async () => {
    setApplicationStoreForTest(new MemoryApplicationStore());
    const res = await POST(
      makeRequest({
        name: "",
        prefectureCode: "40",
        introduction: "",
        presences: [],
      }),
    );
    expect(res.status).toBe(400);
    const json = (await res.json()) as { ok: boolean; errors: unknown[] };
    expect(json.ok).toBe(false);
    expect(json.errors.length).toBeGreaterThan(0);
  });

  it("ハニーポット送信は保存せず成功を装う", async () => {
    const store = new MemoryApplicationStore();
    setApplicationStoreForTest(store);
    const res = await POST(
      makeRequest({
        name: "spam",
        prefectureCode: "13",
        introduction: "spam",
        website: "http://bot.example",
        presences: [
          {
            platform: "youtube",
            url: "https://www.youtube.com/@spam",
          },
        ],
      }),
    );
    expect(res.status).toBe(200);
    expect(await store.list()).toHaveLength(0);
  });
});
