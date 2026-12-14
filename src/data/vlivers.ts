import { platformsFromPresences } from "@/data/platforms";
import type { VLiver } from "@/types/vliver";

/**
 * 公開カタログのシード。
 *
 * 方針:
 * - curated: 本人／公式が公開しているチャンネル名・公式リンク・活動地域の根拠があるもののみ
 * - sample: UI デモ用。一覧では「サンプル」と明示し、実在人物ではない
 * - 居住地の推測や非公開連絡先は載せない
 * - 本サイト固有の掲載同意は未取得。削除依頼があれば外す前提
 */
const RAW_SEED = [
  {
    id: "curated-onikiri-cyan",
    name: "鬼霧シアン",
    prefectureCode: "01" as const,
    tags: ["ご当地", "観光"],
    localTags: ["観光", "公認", "ご当地グルメ", "地元ネタ"] as const,
    presences: [
      {
        platform: "youtube" as const,
        url: "https://www.youtube.com/channel/UCb7UgUPn1WveiCyHImLFgfA",
      },
    ],
    links: [
      {
        label: "公式サイト",
        url: "https://cyanonikiri.wixsite.com/cyan",
      },
    ],
    description:
      "北海道／釧路の魅力を発信。チャンネル名・観光大使としての活動は公式に公開されています。",
    status: "published" as const,
    origin: "curated" as const,
    evidenceNote:
      "公式YouTubeチャンネル名・公式サイト、および観光大使としての公開情報",
  },
  {
    id: "curated-iwate-sachiko",
    name: "岩手さちこ",
    prefectureCode: "03" as const,
    tags: ["ご当地", "岩手"],
    localTags: ["公認", "地元ネタ", "観光"] as const,
    presences: [
      {
        platform: "youtube" as const,
        url: "https://www.youtube.com/channel/UCo4QPIAM3r2Bb187XSi4tGQ",
      },
    ],
    links: [],
    description: "岩手県公認 VTuber。公式チャンネルで自己紹介・県の魅力を発信。",
    status: "published" as const,
    origin: "curated" as const,
    evidenceNote: "岩手県公認として公式チャンネルで公開",
  },
  {
    id: "curated-ibara-hiyori",
    name: "茨ひより",
    prefectureCode: "08" as const,
    tags: ["ご当地", "茨城"],
    localTags: ["公認", "地元ネタ", "観光"] as const,
    presences: [
      {
        platform: "youtube" as const,
        url: "https://www.youtube.com/@IbakiraTvCH",
      },
    ],
    links: [],
    description:
      "茨城県公認 VTuber。いばキラTV などで県の魅力を発信（公開チャンネル情報）。",
    status: "published" as const,
    origin: "curated" as const,
    evidenceNote: "茨城県公認・いばキラTV 公開チャンネル",
  },
  {
    id: "curated-kasukabe-tsukushi",
    name: "春日部つくし",
    prefectureCode: "11" as const,
    tags: ["ご当地", "埼玉", "観光"],
    localTags: ["公認", "観光", "地元ネタ"] as const,
    presences: [
      {
        platform: "youtube" as const,
        url: "https://www.youtube.com/channel/UCHccxX2p_9DB_HPnXSb2omw",
      },
    ],
    links: [
      {
        label: "公式サイト",
        url: "https://tsukushinyoki10.wixsite.com/tsukushiofficial",
      },
    ],
    description:
      "埼玉バーチャル観光大使として公開活動。チャンネル名と活動地域は公開情報。",
    status: "published" as const,
    origin: "curated" as const,
    evidenceNote: "埼玉バーチャル観光大使の公式発表・公式YouTube/サイト",
  },
  {
    id: "curated-nema-ui",
    name: "根間うい",
    prefectureCode: "47" as const,
    tags: ["ご当地", "沖縄"],
    localTags: ["地元ネタ", "方言", "ご当地グルメ", "観光"] as const,
    presences: [
      {
        platform: "youtube" as const,
        url: "https://www.youtube.com/@NemaUi",
      },
    ],
    links: [],
    description:
      "沖縄発として公開活動する VTuber。チャンネル名と沖縄発信は公開情報。",
    status: "published" as const,
    origin: "curated" as const,
    evidenceNote: "公式チャンネル「根間ういちゃんねる」および公開プロフィール",
  },
  {
    id: "sample-map-demo",
    name: "サンプル雪音（デモ用）",
    prefectureCode: "13" as const,
    tags: ["サンプル", "雑談"],
    localTags: ["地元ネタ"] as const,
    presences: [
      {
        platform: "youtube" as const,
        url: "https://www.youtube.com/@sample-yukine-demo",
      },
      {
        platform: "twitch" as const,
        url: "https://www.twitch.tv/sample_yukine_demo",
      },
      {
        platform: "iriam" as const,
        handleOrNote: "デモ用IRIAM ID: sample_yukine（実在しません）",
      },
    ],
    links: [],
    description:
      "【サンプル】UI 確認用の架空エントリです。YouTube／Twitch／IRIAM の複数媒体表示デモ。実在の人物ではありません。",
    status: "published" as const,
    origin: "sample" as const,
    evidenceNote: "デモ専用。実データではない",
  },
  {
    id: "sample-osaka-iriam",
    name: "サンプル浪花（デモ用）",
    prefectureCode: "27" as const,
    tags: ["サンプル", "方言"],
    localTags: ["方言", "地元ネタ"] as const,
    presences: [
      {
        platform: "iriam" as const,
        url: "https://web.iriam.app/s/user/sample_naniwa",
      },
      {
        platform: "twitcasting" as const,
        handleOrNote: "デモ用ツイキャス: sample_naniwa",
      },
    ],
    links: [],
    description:
      "【サンプル】IRIAM／ツイキャス勢向け UI デモ。実在の人物ではありません。",
    status: "published" as const,
    origin: "sample" as const,
    evidenceNote: "デモ専用。実データではない",
  },
];

export const VLIVER_SEED: VLiver[] = RAW_SEED.map((entry) => ({
  ...entry,
  localTags: [...entry.localTags],
  platforms: platformsFromPresences(entry.presences),
}));
