import type { PlatformPresence } from "@/data/platforms";
import type {
  LocalTag,
  Platform,
  PrefectureCode,
  PublicationStatus,
} from "@/types/vliver";

/** 掲載申請（公開前は pending） */
export interface ApplicationRecord {
  id: string;
  name: string;
  prefectureCode: PrefectureCode;
  /** 媒体とリンクの紐づけ */
  platforms: Platform[];
  presences: PlatformPresence[];
  /** @deprecated 旧フィールド互換。新規は presences を使う */
  primaryUrl?: string;
  extraLinks?: string[];
  tags: string[];
  localTags: LocalTag[];
  introduction: string;
  contactEmail?: string;
  status: PublicationStatus;
  createdAt: string;
  updatedAt: string;
  /** 審査メモ（公開しない） */
  reviewNote?: string;
}

/** フォーム／API に送る入力（ハニーポット含む） */
export interface ApplicationInput {
  name: string;
  prefectureCode: string;
  /** 選択媒体ごとの URL／申告 */
  presences: Array<{
    platform: string;
    url?: string;
    handleOrNote?: string;
  }>;
  tags?: string;
  localTags?: string[];
  introduction: string;
  contactEmail?: string;
  /** ハニーポット。人間は空のまま */
  website?: string;
  /** 旧 API 互換（移行期間） */
  platforms?: string[];
  primaryUrl?: string;
  extraLinks?: string;
}

export interface ApplicationValidationError {
  field: string;
  message: string;
}
