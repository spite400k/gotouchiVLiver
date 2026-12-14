import type { LocalTag, Platform, PrefectureCode, VLiver } from "@/types/vliver";

export interface VLiverFilter {
  prefectureCode?: PrefectureCode | null;
  query?: string;
  platform?: Platform | "";
  tag?: string;
  localTag?: LocalTag | "";
  /** 公開済みのみ（デフォルト true） */
  publishedOnly?: boolean;
  /** sample を除外（デフォルト false＝含めるが UI で明示） */
  excludeSample?: boolean;
}

function normalize(text: string): string {
  return text.trim().toLowerCase();
}

export function filterVLivers(
  vlivers: readonly VLiver[],
  filter: VLiverFilter,
): VLiver[] {
  const query = filter.query ? normalize(filter.query) : "";
  const tag = filter.tag ? normalize(filter.tag) : "";
  const publishedOnly = filter.publishedOnly !== false;

  return vlivers.filter((v) => {
    if (publishedOnly && v.status !== "published") return false;
    if (filter.excludeSample && v.origin === "sample") return false;
    if (filter.prefectureCode && v.prefectureCode !== filter.prefectureCode) {
      return false;
    }
    if (filter.platform) {
      const platforms =
        v.presences?.length > 0
          ? v.presences.map((p) => p.platform)
          : v.platforms;
      if (!platforms.includes(filter.platform)) return false;
    }
    if (tag && !v.tags.some((t) => normalize(t).includes(tag))) {
      return false;
    }
    if (
      filter.localTag &&
      !(v.localTags ?? []).includes(filter.localTag)
    ) {
      return false;
    }
    if (query) {
      const haystack = normalize(
        [
          v.name,
          ...v.tags,
          ...(v.localTags ?? []),
          v.description ?? "",
        ].join(" "),
      );
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function collectTags(vlivers: readonly VLiver[]): string[] {
  const set = new Set<string>();
  for (const v of vlivers) {
    if (v.status !== "published") continue;
    for (const tag of v.tags) set.add(tag);
  }
  return [...set].sort((a, b) => a.localeCompare(b, "ja"));
}

export function collectLocalTags(vlivers: readonly VLiver[]): LocalTag[] {
  const set = new Set<LocalTag>();
  for (const v of vlivers) {
    if (v.status !== "published") continue;
    for (const tag of v.localTags ?? []) set.add(tag);
  }
  return [...set].sort((a, b) => a.localeCompare(b, "ja")) as LocalTag[];
}

export function countByPrefecture(
  vlivers: readonly VLiver[],
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const v of vlivers) {
    if (v.status !== "published") continue;
    counts[v.prefectureCode] = (counts[v.prefectureCode] ?? 0) + 1;
  }
  return counts;
}
