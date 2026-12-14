import {
  getPlatformLabel,
  platformsFromPresences,
  type PlatformPresence,
} from "@/data/platforms";
import type { ApplicationRecord } from "@/types/application";
import type { ExternalLink, VLiver } from "@/types/vliver";

function normalizePresences(app: ApplicationRecord): PlatformPresence[] {
  if (app.presences && app.presences.length > 0) {
    return app.presences;
  }
  // 旧レコード互換
  const platforms = app.platforms ?? [];
  const primary = app.primaryUrl;
  return platforms.map((platform, index) => ({
    platform,
    url: index === 0 ? primary : undefined,
  }));
}

/** 承認済み申請を公開カタログ用の VLiver に変換 */
export function applicationToVLiver(app: ApplicationRecord): VLiver {
  const presences = normalizePresences(app);
  const links: ExternalLink[] = [
    ...presences
      .filter((p) => p.url)
      .map((p) => ({
        label: getPlatformLabel(p.platform),
        url: p.url!,
      })),
    ...(app.extraLinks ?? [])
      .filter((url) => !presences.some((p) => p.url === url))
      .map((url, i) => ({
        label: `リンク${i + 1}`,
        url,
      })),
  ];

  // contactEmail など個人情報は公開カタログに含めない
  return {
    id: app.id,
    name: app.name,
    prefectureCode: app.prefectureCode,
    platforms: platformsFromPresences(presences),
    presences,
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
