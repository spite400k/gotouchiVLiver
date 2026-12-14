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
export const VLIVER_SEED: VLiver[] = [
  {
    id: "curated-onikiri-cyan",
    name: "鬼霧シアン",
    prefectureCode: "01",
    platforms: ["youtube"],
    tags: ["ご当地", "観光"],
    localTags: ["観光", "公認", "ご当地グルメ", "地元ネタ"],
    links: [
      {
        label: "YouTube",
        url: "https://www.youtube.com/channel/UCb7UgUPn1WveiCyHImLFgfA",
      },
      {
        label: "公式サイト",
        url: "https://cyanonikiri.wixsite.com/cyan",
      },
    ],
    description:
      "北海道／釧路の魅力を発信。チャンネル名・観光大使としての活動は公式に公開されています。",
    status: "published",
    origin: "curated",
    evidenceNote:
      "公式YouTubeチャンネル名・公式サイト、および観光大使としての公開情報",
  },
  {
    id: "curated-iwate-sachiko",
    name: "岩手さちこ",
    prefectureCode: "03",
    platforms: ["youtube"],
    tags: ["ご当地", "岩手"],
    localTags: ["公認", "地元ネタ", "観光"],
    links: [
      {
        label: "YouTube",
        url: "https://www.youtube.com/channel/UCo4QPIAM3r2Bb187XSi4tGQ",
      },
    ],
    description: "岩手県公認 VTuber。公式チャンネルで自己紹介・県の魅力を発信。",
    status: "published",
    origin: "curated",
    evidenceNote: "岩手県公認として公式チャンネルで公開",
  },
  {
    id: "curated-ibara-hiyori",
    name: "茨ひより",
    prefectureCode: "08",
    platforms: ["youtube"],
    tags: ["ご当地", "茨城"],
    localTags: ["公認", "地元ネタ", "観光"],
    links: [
      {
        label: "YouTube（いばキラTV）",
        url: "https://www.youtube.com/@IbakiraTvCH",
      },
    ],
    description:
      "茨城県公認 VTuber。いばキラTV などで県の魅力を発信（公開チャンネル情報）。",
    status: "published",
    origin: "curated",
    evidenceNote: "茨城県公認・いばキラTV 公開チャンネル",
  },
  {
    id: "curated-kasukabe-tsukushi",
    name: "春日部つくし",
    prefectureCode: "11",
    platforms: ["youtube"],
    tags: ["ご当地", "埼玉", "観光"],
    localTags: ["公認", "観光", "地元ネタ"],
    links: [
      {
        label: "YouTube",
        url: "https://www.youtube.com/channel/UCHccxX2p_9DB_HPnXSb2omw",
      },
      {
        label: "公式サイト",
        url: "https://tsukushinyoki10.wixsite.com/tsukushiofficial",
      },
    ],
    description:
      "埼玉バーチャル観光大使として公開活動。チャンネル名と活動地域は公開情報。",
    status: "published",
    origin: "curated",
    evidenceNote: "埼玉バーチャル観光大使の公式発表・公式YouTube/サイト",
  },
  {
    id: "curated-nema-ui",
    name: "根間うい",
    prefectureCode: "47",
    platforms: ["youtube"],
    tags: ["ご当地", "沖縄"],
    localTags: ["地元ネタ", "方言", "ご当地グルメ", "観光"],
    links: [
      {
        label: "YouTube",
        url: "https://www.youtube.com/@NemaUi",
      },
    ],
    description:
      "沖縄発として公開活動する VTuber。チャンネル名と沖縄発信は公開情報。",
    status: "published",
    origin: "curated",
    evidenceNote: "公式チャンネル「根間ういちゃんねる」および公開プロフィール",
  },
  {
    id: "sample-map-demo",
    name: "サンプル雪音（デモ用）",
    prefectureCode: "13",
    platforms: ["youtube", "twitch"],
    tags: ["サンプル", "雑談"],
    localTags: ["地元ネタ"],
    links: [{ label: "Example", url: "https://example.com/sample-yukine" }],
    description:
      "【サンプル】UI 確認用の架空エントリです。実在の人物ではありません。",
    status: "published",
    origin: "sample",
    evidenceNote: "デモ専用。実データではない",
  },
];
