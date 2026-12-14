import type { ApplicationRecord } from "@/types/application";
import type { VLiver } from "@/types/vliver";

/** 承認済み申請を公開カタログ用の VLiver に変換 */
export function applicationToVLiver(app: ApplicationRecord): VLiver {
  const links = [
    { label: "公式", url: app.primaryUrl },
    ...app.extraLinks.map((url, i) => ({
      label: `リンク${i + 1}`,
      url,
    })),
  ];

  return {
    id: app.id,
    name: app.name,
    prefectureCode: app.prefectureCode,
    platforms: app.platforms,
    tags: app.tags,
    localTags: app.localTags,
    links,
    description: app.introduction,
    status: app.status,
    origin: "submitted",
    submittedAt: app.createdAt,
    updatedAt: app.updatedAt,
  };
}
