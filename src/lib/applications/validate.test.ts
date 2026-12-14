import { describe, expect, it } from "vitest";
import { validateApplicationInput } from "@/lib/applications/validate";

const validBase = {
  name: "テストライバー",
  prefectureCode: "13",
  introduction: "東京で活動しています。",
  presences: [
    {
      platform: "youtube",
      url: "https://www.youtube.com/@test-liver",
    },
  ],
};

describe("validateApplicationInput", () => {
  it("正しい入力を受理する", () => {
    const result = validateApplicationInput(validBase);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.name).toBe("テストライバー");
      expect(result.data.platforms).toEqual(["youtube"]);
      expect(result.data.presences[0]?.url).toContain("youtube.com");
    }
  });

  it("複数媒体（IRIAM URL なし＋申告）を受理する", () => {
    const result = validateApplicationInput({
      ...validBase,
      prefectureCode: "27",
      presences: [
        {
          platform: "iriam",
          handleOrNote: "iriam-id-demo",
        },
        {
          platform: "twitcasting",
          url: "https://twitcasting.tv/demo_user",
        },
      ],
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.platforms).toEqual(["iriam", "twitcasting"]);
    }
  });

  it("必須欠落でエラーを返す", () => {
    const result = validateApplicationInput({
      name: "",
      prefectureCode: "",
      introduction: "",
      presences: [],
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      const fields = result.errors.map((e) => e.field);
      expect(fields).toContain("name");
      expect(fields).toContain("prefectureCode");
      expect(fields).toContain("presences");
      expect(fields).toContain("introduction");
    }
  });

  it("媒体 URL 不一致を拒否する", () => {
    const result = validateApplicationInput({
      ...validBase,
      presences: [
        {
          platform: "pococha",
          url: "https://www.youtube.com/@wrong",
        },
      ],
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(
        result.errors.some((e) => e.field === "presence.pococha"),
      ).toBe(true);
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

  it("旧形式 platforms+primaryUrl も受理する", () => {
    const result = validateApplicationInput({
      name: "旧形式",
      prefectureCode: "40",
      introduction: "福岡",
      platforms: ["showroom"],
      primaryUrl: "https://www.showroom-live.com/demo",
      presences: [],
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.presences[0]?.platform).toBe("showroom");
    }
  });
});
