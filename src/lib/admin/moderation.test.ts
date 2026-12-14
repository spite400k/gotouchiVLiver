import { afterEach, describe, expect, it } from "vitest";
import {
  moderateApplication,
  toPublishedCatalogEntry,
} from "@/lib/admin/moderation";
import {
  MemoryApplicationStore,
  setApplicationStoreForTest,
} from "@/lib/applications/store";
import { getPublishedCatalog } from "@/lib/catalog";
import { applicationToVLiver } from "@/lib/applications/to-vliver";

afterEach(() => {
  setApplicationStoreForTest(undefined);
});

async function seedPending() {
  const store = new MemoryApplicationStore();
  setApplicationStoreForTest(store);
  const created = await store.create({
    name: "審査用ライバー",
    prefectureCode: "27",
    platforms: ["iriam"],
    presences: [{ platform: "iriam", handleOrNote: "id-demo" }],
    tags: ["方言"],
    localTags: ["方言"],
    introduction: "大阪で配信",
    contactEmail: "secret@example.com",
  });
  return { store, created };
}

describe("moderateApplication", () => {
  it("承認すると published になり公開カタログへ載る（連絡先は出ない）", async () => {
    const { created } = await seedPending();
    const result = await moderateApplication(created.id, "approve");
    expect(result.ok).toBe(true);
    if (!result.ok || !result.application) throw new Error("expected app");
    expect(result.application.status).toBe("published");

    const publicEntry = applicationToVLiver(result.application);
    expect(publicEntry.origin).toBe("submitted");
    expect(JSON.stringify(publicEntry)).not.toContain("secret@example.com");
    expect(toPublishedCatalogEntry(result.application)?.status).toBe(
      "published",
    );

    const catalog = await getPublishedCatalog();
    expect(catalog.some((v) => v.id === created.id)).toBe(true);
  });

  it("却下には理由が必須", async () => {
    const { created } = await seedPending();
    const noReason = await moderateApplication(created.id, "reject");
    expect(noReason.ok).toBe(false);

    const rejected = await moderateApplication(
      created.id,
      "reject",
      "公開リンクが確認できない",
    );
    expect(rejected.ok).toBe(true);
    if (!rejected.ok || !rejected.application) throw new Error("expected app");
    expect(rejected.application.status).toBe("rejected");
    expect(rejected.application.reviewNote).toContain("公開リンク");

    const catalog = await getPublishedCatalog();
    expect(catalog.some((v) => v.id === created.id)).toBe(false);
  });

  it("公開後に非公開へ戻せる", async () => {
    const { created } = await seedPending();
    await moderateApplication(created.id, "approve");
    const unpublished = await moderateApplication(created.id, "unpublish");
    expect(unpublished.ok).toBe(true);
    if (!unpublished.ok || !unpublished.application) {
      throw new Error("expected app");
    }
    expect(unpublished.application.status).toBe("draft");
    const catalog = await getPublishedCatalog();
    expect(catalog.some((v) => v.id === created.id)).toBe(false);
  });

  it("削除できる", async () => {
    const { store, created } = await seedPending();
    const deleted = await moderateApplication(created.id, "delete");
    expect(deleted.ok).toBe(true);
    if (!deleted.ok) throw new Error("expected ok");
    expect(deleted.deleted).toBe(true);
    expect(await store.findById(created.id)).toBeUndefined();
  });
});
