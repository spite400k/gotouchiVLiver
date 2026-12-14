import { describe, expect, it } from "vitest";
import { MemoryApplicationStore } from "@/lib/applications/store";
import { applicationToVLiver } from "@/lib/applications/to-vliver";

describe("MemoryApplicationStore", () => {
  it("申請を pending で保存し、承認後に公開変換できる", async () => {
    const store = new MemoryApplicationStore();
    const created = await store.create({
      name: "申請テスト",
      prefectureCode: "27",
      platforms: ["twitch"],
      primaryUrl: "https://example.com/osaka",
      extraLinks: [],
      tags: ["お笑い"],
      localTags: ["方言"],
      introduction: "大阪で配信しています",
    });

    expect(created.status).toBe("pending");
    const listed = await store.list();
    expect(listed).toHaveLength(1);

    const approved = await store.updateStatus(created.id, "published", "ok");
    expect(approved?.status).toBe("published");

    const asVLiver = applicationToVLiver(approved!);
    expect(asVLiver.origin).toBe("submitted");
    expect(asVLiver.prefectureCode).toBe("27");
    expect(asVLiver.localTags).toContain("方言");
  });
});
