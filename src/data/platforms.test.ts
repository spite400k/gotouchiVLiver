import { describe, expect, it } from "vitest";
import {
  PLATFORM_DEFINITIONS,
  matchesPlatformUrl,
  validatePlatformPresence,
} from "@/data/platforms";

describe("platforms catalog", () => {
  it("第一級媒体を定義している", () => {
    const ids = PLATFORM_DEFINITIONS.map((d) => d.id);
    expect(ids).toEqual([
      "youtube",
      "iriam",
      "twitcasting",
      "mixch",
      "pococha",
      "seventeen",
      "nico",
      "tiktok",
      "twitch",
      "showroom",
      "other",
    ]);
    expect(ids.at(-1)).toBe("other");
  });

  it("YouTube / IRIAM の URL パターンを判定する", () => {
    expect(
      matchesPlatformUrl(
        "youtube",
        "https://www.youtube.com/channel/UCxxxxxx",
      ),
    ).toBe(true);
    expect(
      matchesPlatformUrl("iriam", "https://web.iriam.app/s/user/abc"),
    ).toBe(true);
    expect(matchesPlatformUrl("iriam", "https://www.youtube.com/@x")).toBe(
      false,
    );
  });

  it("IRIAM は URL なしでも handle 申告を許容する", () => {
    expect(
      validatePlatformPresence({
        platform: "iriam",
        handleOrNote: "app-id-123",
      }),
    ).toBeNull();
  });

  it("YouTube は URL 必須", () => {
    expect(
      validatePlatformPresence({
        platform: "youtube",
        handleOrNote: "only-handle",
      }),
    ).toMatch(/URL/);
  });

  it("誤ったドメインの URL を拒否する", () => {
    expect(
      validatePlatformPresence({
        platform: "twitch",
        url: "https://example.com/not-twitch",
      }),
    ).toMatch(/形式/);
  });
});
