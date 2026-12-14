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
  platforms: Platform[];
  primaryUrl: string;
  extraLinks: string[];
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
  platforms: string[];
  primaryUrl: string;
  extraLinks?: string;
  tags?: string;
  localTags?: string[];
  introduction: string;
  contactEmail?: string;
  /** ハニーポット。人間は空のまま */
  website?: string;
}

export interface ApplicationValidationError {
  field: string;
  message: string;
}
