import { describe, expect, it } from "vitest";
import {
  PREFECTURES,
  getPrefectureBySlug,
  getPrefecturePath,
} from "@/data/prefectures";

describe("prefecture slugs", () => {
  it("47都道府県すべてに一意の slug がある", () => {
    expect(PREFECTURES).toHaveLength(47);
    const slugs = PREFECTURES.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(47);
  });

  it("hokkaido / tokyo を解決できる", () => {
    expect(getPrefectureBySlug("hokkaido")?.code).toBe("01");
    expect(getPrefectureBySlug("tokyo")?.name).toBe("東京都");
    expect(getPrefecturePath("47")).toBe("/prefectures/okinawa");
  });
});
