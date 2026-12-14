/** @vitest-environment node */
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DbApplicationStore } from "@/lib/applications/db-store";
import { sql } from "@/lib/db";

describe("DbApplicationStore", () => {
  beforeEach(async () => {
    await sql("delete from applications");
  });

  afterEach(async () => {
    await sql("delete from applications");
  });

  it("申請を Postgres/PGlite に保存・更新・削除できる", async () => {
    const store = new DbApplicationStore();
    const created = await store.create({
      name: "DB申請",
      prefectureCode: "13",
      platforms: ["youtube"],
      presences: [{ platform: "youtube", url: "https://www.youtube.com/@dbdemo" }],
      tags: ["ゲーム"],
      localTags: ["ご当地ネタ"],
      introduction: "東京で配信",
      contactEmail: "demo@example.com",
    });

    expect(created.status).toBe("pending");
    expect(await store.findById(created.id)).toMatchObject({
      name: "DB申請",
      prefectureCode: "13",
    });

    const approved = await store.updateStatus(created.id, "published", "ok");
    expect(approved?.status).toBe("published");
    expect(approved?.reviewNote).toBe("ok");

    expect(await store.list()).toHaveLength(1);
    expect(await store.remove(created.id)).toBe(true);
    expect(await store.list()).toHaveLength(0);
  });
});
