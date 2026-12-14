/** 配信・活動プラットフォーム */
export type Platform =
  | "youtube"
  | "twitch"
  | "nico"
  | "showroom"
  | "mildom"
  | "openrec"
  | "tiktok"
  | "other";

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

/** 公開ステータス（申請フォーム追加時に pending / draft を利用） */
export type PublicationStatus = "published" | "pending" | "draft";

export interface ExternalLink {
  label: string;
  url: string;
}

/**
 * Vライバー / VTuber エントリ
 * - prefectureCode は自己申告の活動地域（実在確認は将来の運用で）
 * - status で公開フローを拡張可能
 */
export interface VLiver {
  id: string;
  name: string;
  prefectureCode: PrefectureCode;
  platforms: Platform[];
  tags: string[];
  links: ExternalLink[];
  description?: string;
  status: PublicationStatus;
  /** 将来の申請メタデータ用（シードでは省略可） */
  submittedAt?: string;
  updatedAt?: string;
}

export interface Prefecture {
  code: PrefectureCode;
  name: string;
  region: string;
}

export const PLATFORM_LABELS: Record<Platform, string> = {
  youtube: "YouTube",
  twitch: "Twitch",
  nico: "ニコニコ",
  showroom: "SHOWROOM",
  mildom: "Mildom",
  openrec: "OPENREC",
  tiktok: "TikTok",
  other: "その他",
};
