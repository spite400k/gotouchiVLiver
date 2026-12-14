import { describe, expect, it } from "vitest";
import { validateApplicationInput } from "@/lib/applications/validate";

const validBase = {
  name: "テストライバー",
  prefectureCode: "13",
  platforms: ["youtube"],
  primaryUrl: "https://example.com/channel",
  introduction: "東京で活動しています。",
};

describe("validateApplicationInput", () => {
  it("正しい入力を受理する", () => {
    const result = validateApplicationInput(validBase);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.name).toBe("テストライバー");
      expect(result.data.prefectureCode).toBe("13");
    }
  });

  it("必須欠落でエラーを返す", () => {
    const result = validateApplicationInput({
      name: "",
      prefectureCode: "",
      platforms: [],
      primaryUrl: "",
      introduction: "",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      const fields = result.errors.map((e) => e.field);
      expect(fields).toContain("name");
      expect(fields).toContain("prefectureCode");
      expect(fields).toContain("platforms");
      expect(fields).toContain("primaryUrl");
      expect(fields).toContain("introduction");
    }
  });

  it("不正な URL を拒否する", () => {
    const result = validateApplicationInput({
      ...validBase,
      primaryUrl: "not-a-url",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.some((e) => e.field === "primaryUrl")).toBe(true);
    }
  });

  it("ハニーポットが埋まっていると拒否する", () => {
    const result = validateApplicationInput({
      ...validBase,
      website: "http://spam.example",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors[0]?.field).toBe("website");
    }
  });

  it("ご当地タグと任意メールを受理する", () => {
    const result = validateApplicationInput({
      ...validBase,
      localTags: ["方言", "ご当地グルメ"],
      tags: "歌, 雑談",
      contactEmail: "hello@example.com",
      extraLinks: "https://example.com/x\nhttps://example.com/twitch",
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.localTags).toEqual(["方言", "ご当地グルメ"]);
      expect(result.data.tags).toEqual(["歌", "雑談"]);
      expect(result.data.extraLinks).toHaveLength(2);
    }
  });
});
