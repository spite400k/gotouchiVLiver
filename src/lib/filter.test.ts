import { describe, expect, it } from "vitest";
import { VLIVER_SEED } from "@/data/vlivers";
import {
  collectTags,
  countByPrefecture,
  filterVLivers,
} from "@/lib/filter";

describe("filterVLivers", () => {
  it("公開済みのみを返す（pending を除外）", () => {
    const result = filterVLivers(VLIVER_SEED, {});
    expect(result.every((v) => v.status === "published")).toBe(true);
    expect(result.some((v) => v.id === "vl-tokyo-pending")).toBe(false);
  });

  it("都道府県コードで絞り込む", () => {
    const result = filterVLivers(VLIVER_SEED, { prefectureCode: "13" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((v) => v.prefectureCode === "13")).toBe(true);
  });

  it("名前で検索できる", () => {
    const result = filterVLivers(VLIVER_SEED, { query: "オーロラ" });
    expect(result).toHaveLength(1);
    expect(result[0]?.name).toBe("オーロラ雪音");
  });

  it("タグで検索できる", () => {
    const result = filterVLivers(VLIVER_SEED, { query: "ASMR" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((v) => v.tags.some((t) => t.includes("ASMR")))).toBe(
      true,
    );
  });

  it("プラットフォームで絞り込む", () => {
    const result = filterVLivers(VLIVER_SEED, { platform: "twitch" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((v) => v.platforms.includes("twitch"))).toBe(true);
  });

  it("タグセレクトで絞り込む", () => {
    const result = filterVLivers(VLIVER_SEED, { tag: "ご当地" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((v) => v.tags.includes("ご当地"))).toBe(true);
  });
});

describe("countByPrefecture / collectTags", () => {
  it("都道府県ごとの件数を集計する", () => {
    const counts = countByPrefecture(VLIVER_SEED);
    expect(counts["13"]).toBe(2);
    expect(counts["27"]).toBe(2);
    expect(counts["01"]).toBe(1);
  });

  it("タグ一覧を重複なく返す", () => {
    const tags = collectTags(VLIVER_SEED);
    expect(tags).toContain("雑談");
    expect(new Set(tags).size).toBe(tags.length);
  });
});
