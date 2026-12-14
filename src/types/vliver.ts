import type { Platform, PlatformPresence } from "@/data/platforms";

export type { Platform, PlatformPresence } from "@/data/platforms";
export { PLATFORM_LABELS, PLATFORM_OPTIONS } from "@/data/platforms";

/**
 * ISO 3166-2:JP 風の都道府県コード（01–47）
 * 将来の API / DB でも同じコード体系を使う想定
 */
export type PrefectureCode =
  | "01"
  | "02"
  | "03"
  | "04"
  | "05"
  | "06"
  | "07"
  | "08"
  | "09"
  | "10"
  | "11"
  | "12"
  | "13"
  | "14"
  | "15"
  | "16"
  | "17"
  | "18"
  | "19"
  | "20"
  | "21"
  | "22"
  | "23"
  | "24"
  | "25"
  | "26"
  | "27"
  | "28"
  | "29"
  | "30"
  | "31"
  | "32"
  | "33"
  | "34"
  | "35"
  | "36"
  | "37"
  | "38"
  | "39"
  | "40"
  | "41"
  | "42"
  | "43"
  | "44"
  | "45"
  | "46"
  | "47";

/** 公開ステータス（申請 → 審査 → 公開） */
export type PublicationStatus = "published" | "pending" | "draft" | "rejected";

/** データの出どころ */
export type DataOrigin = "curated" | "submitted" | "sample";

/**
 * ご当地タグ（固定体系）。自由タグは tags 側に入れる
 */
export type LocalTag =
  | "地元ネタ"
  | "方言"
  | "ご当地グルメ"
  | "観光"
  | "祭り"
  | "公認"
  | "企業案件";

export const LOCAL_TAGS: LocalTag[] = [
  "地元ネタ",
  "方言",
  "ご当地グルメ",
  "観光",
  "祭り",
  "公認",
  "企業案件",
];

/** 媒体以外の補助リンク（公式サイトなど） */
export interface ExternalLink {
  label: string;
  url: string;
}

/**
 * Vライバー / VTuber エントリ
 * - prefectureCode は自己申告または公に示された活動地域（居住地の推測はしない）
 * - presences が媒体とリンクの紐づけ（正）
 * - platforms は絞り込み用の冗長フィールド（presences から導出して保持）
 * - origin=sample はデモ用。公開一覧では明示する
 */
export interface VLiver {
  id: string;
  name: string;
  prefectureCode: PrefectureCode;
  /** @deprecated 互換用。表示・検証は presences を正とする */
  platforms: Platform[];
  /** 媒体ごとの URL／申告 */
  presences: PlatformPresence[];
  tags: string[];
  localTags?: LocalTag[];
  /** 媒体以外の公開リンク */
  links: ExternalLink[];
  description?: string;
  status: PublicationStatus;
  origin: DataOrigin;
  /** 出典メモ（公開情報の根拠。個人情報は書かない） */
  evidenceNote?: string;
  submittedAt?: string;
  updatedAt?: string;
}

export interface Prefecture {
  code: PrefectureCode;
  name: string;
  region: string;
  /** URL 用スラッグ（例: hokkaido） */
  slug: string;
}
