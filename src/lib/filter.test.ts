import { describe, expect, it } from "vitest";
import { VLIVER_SEED } from "@/data/vlivers";
import {
  collectLocalTags,
  collectTags,
  countByPrefecture,
  filterVLivers,
} from "@/lib/filter";

describe("filterVLivers", () => {
  it("公開済みのみを返す", () => {
    const result = filterVLivers(VLIVER_SEED, {});
    expect(result.every((v) => v.status === "published")).toBe(true);
  });

  it("都道府県コードで絞り込む", () => {
    const result = filterVLivers(VLIVER_SEED, { prefectureCode: "01" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((v) => v.prefectureCode === "01")).toBe(true);
  });

  it("名前で検索できる", () => {
    const result = filterVLivers(VLIVER_SEED, { query: "鬼霧" });
    expect(result.some((v) => v.name.includes("鬼霧"))).toBe(true);
  });

  it("ご当地タグで絞り込む", () => {
    const result = filterVLivers(VLIVER_SEED, { localTag: "公認" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((v) => v.localTags?.includes("公認"))).toBe(true);
  });

  it("IRIAM 媒体で絞り込める", () => {
    const result = filterVLivers(VLIVER_SEED, { platform: "iriam" });
    expect(result.length).toBeGreaterThan(0);
    expect(
      result.every((v) =>
        (v.presences ?? []).some((p) => p.platform === "iriam"),
      ),
    ).toBe(true);
  });

  it("サンプルを除外できる", () => {
    const result = filterVLivers(VLIVER_SEED, { excludeSample: true });
    expect(result.every((v) => v.origin !== "sample")).toBe(true);
  });
});

describe("countByPrefecture / collectTags", () => {
  it("都道府県ごとの件数を集計する", () => {
    const counts = countByPrefecture(VLIVER_SEED);
    expect(counts["01"]).toBeGreaterThanOrEqual(1);
    expect(counts["47"]).toBeGreaterThanOrEqual(1);
  });

  it("タグ一覧を返す", () => {
    const tags = collectTags(VLIVER_SEED);
    expect(tags.length).toBeGreaterThan(0);
    expect(collectLocalTags(VLIVER_SEED)).toContain("公認");
  });
});
