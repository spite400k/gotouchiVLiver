/**
 * 配信媒体の一元定義。
 * 表示名・色・URL パターン・申請プレースホルダをここだけに持つ。
 */

export type Platform =
  | "youtube"
  | "iriam"
  | "twitcasting"
  | "mixch"
  | "pococha"
  | "seventeen"
  | "nico"
  | "tiktok"
  | "twitch"
  | "showroom"
  | "other";

export interface PlatformDefinition {
  id: Platform;
  label: string;
  /** バッジ背景 */
  color: string;
  /** バッジ文字色 */
  textColor: string;
  /**
   * URL がこのいずれかにマッチすれば OK。
   * 空配列 = 特定ドメイン強制なし（その他など）
   */
  urlPatterns: RegExp[];
  placeholder: string;
  helpText: string;
  /**
   * true: URL が無い／形が違う場合でも ID・プロフィール文での申告を許容
   */
  allowHandleWithoutUrl: boolean;
}

/** 媒体とリンク／申告の紐づけ */
export interface PlatformPresence {
  platform: Platform;
  /** 公開プロフィール／配信ページ URL（可能な場合） */
  url?: string;
  /** URL が無い・特殊な場合の ID やプロフィール申告文 */
  handleOrNote?: string;
}

export const PLATFORM_DEFINITIONS: PlatformDefinition[] = [
  {
    id: "youtube",
    label: "YouTube",
    color: "#ffeded",
    textColor: "#b71c1c",
    urlPatterns: [
      /^https?:\/\/(www\.)?youtube\.com\//i,
      /^https?:\/\/youtu\.be\//i,
    ],
    placeholder: "https://www.youtube.com/@name または /channel/...",
    helpText: "チャンネルまたは配信ページの URL",
    allowHandleWithoutUrl: false,
  },
  {
    id: "iriam",
    label: "IRIAM",
    color: "#f3e8ff",
    textColor: "#6b21a8",
    urlPatterns: [
      /^https?:\/\/(www\.)?web\.iriam\.app\//i,
      /^https?:\/\/(www\.)?iriam\.com\//i,
      /^https?:\/\/(www\.)?iriam\.app\//i,
    ],
    placeholder: "https://web.iriam.app/s/user/...",
    helpText:
      "IRIAM のユーザー URL。開けない場合はアプリ内 ID やプロフィール文でも可",
    allowHandleWithoutUrl: true,
  },
  {
    id: "twitcasting",
    label: "ツイキャス",
    color: "#e8f4ff",
    textColor: "#0b5cad",
    urlPatterns: [
      /^https?:\/\/(www\.)?twitcasting\.tv\//i,
    ],
    placeholder: "https://twitcasting.tv/ユーザー名",
    helpText: "ツイキャスのユーザーページ URL",
    allowHandleWithoutUrl: true,
  },
  {
    id: "mixch",
    label: "ミクチャ",
    color: "#fff0f5",
    textColor: "#be185d",
    urlPatterns: [
      /^https?:\/\/(www\.)?mixch\.tv\//i,
    ],
    placeholder: "https://mixch.tv/u/...",
    helpText: "ミクチャのプロフィール URL。無い場合は ID 申告可",
    allowHandleWithoutUrl: true,
  },
  {
    id: "pococha",
    label: "Pococha",
    color: "#eef9f3",
    textColor: "#047857",
    urlPatterns: [
      /^https?:\/\/(www\.)?pococha\.com\//i,
    ],
    placeholder: "https://www.pococha.com/...",
    helpText: "Pococha の公開プロフィール URL。無い場合は ID 申告可",
    allowHandleWithoutUrl: true,
  },
  {
    id: "seventeen",
    label: "17LIVE",
    color: "#fff7ed",
    textColor: "#c2410c",
    urlPatterns: [
      /^https?:\/\/(www\.)?17\.live\//i,
      /^https?:\/\/(www\.)?17\.media\./i,
    ],
    placeholder: "https://17.live/...",
    helpText: "17LIVE のルーム／プロフィール URL。無い場合は ID 申告可",
    allowHandleWithoutUrl: true,
  },
  {
    id: "nico",
    label: "ニコニコ生放送",
    color: "#fff8e7",
    textColor: "#a16207",
    urlPatterns: [
      /^https?:\/\/(www\.)?nicovideo\.jp\//i,
      /^https?:\/\/live\.nicovideo\.jp\//i,
      /^https?:\/\/(www\.)?nico\.ms\//i,
    ],
    placeholder: "https://www.nicovideo.jp/user/...",
    helpText: "ユーザー／チャンネル／コミュニティの公開 URL",
    allowHandleWithoutUrl: false,
  },
  {
    id: "tiktok",
    label: "TikTok LIVE",
    color: "#f4f4f5",
    textColor: "#18181b",
    urlPatterns: [
      /^https?:\/\/(www\.)?tiktok\.com\//i,
      /^https?:\/\/vm\.tiktok\.com\//i,
    ],
    placeholder: "https://www.tiktok.com/@name",
    helpText: "TikTok プロフィール URL",
    allowHandleWithoutUrl: false,
  },
  {
    id: "twitch",
    label: "Twitch",
    color: "#f3e8ff",
    textColor: "#5b21b6",
    urlPatterns: [
      /^https?:\/\/(www\.)?twitch\.tv\//i,
    ],
    placeholder: "https://www.twitch.tv/name",
    helpText: "Twitch チャンネル URL",
    allowHandleWithoutUrl: false,
  },
  {
    id: "showroom",
    label: "SHOWROOM",
    color: "#ecfeff",
    textColor: "#0e7490",
    urlPatterns: [
      /^https?:\/\/(www\.)?showroom-live\.com\//i,
    ],
    placeholder: "https://www.showroom-live.com/...",
    helpText: "SHOWROOM ルーム URL",
    allowHandleWithoutUrl: false,
  },
  {
    id: "other",
    label: "その他",
    color: "#f1f5f9",
    textColor: "#334155",
    urlPatterns: [],
    placeholder: "https://... （公開ページ）",
    helpText:
      "OPENREC・Mildom など上記以外。公開 URL か、媒体名＋ID の申告文を記入",
    allowHandleWithoutUrl: true,
  },
];

const byId = new Map(PLATFORM_DEFINITIONS.map((d) => [d.id, d]));

export function getPlatformDefinition(id: Platform): PlatformDefinition {
  const found = byId.get(id);
  if (!found) {
    throw new Error(`Unknown platform: ${id}`);
  }
  return found;
}

export function getPlatformLabel(id: Platform): string {
  return getPlatformDefinition(id).label;
}

/** 絞り込み UI 用。順序は定義順（その他は最後） */
export const PLATFORM_OPTIONS = PLATFORM_DEFINITIONS.map((d) => d.id);

/** 後方互換: 旧ラベルマップ */
export const PLATFORM_LABELS: Record<Platform, string> = Object.fromEntries(
  PLATFORM_DEFINITIONS.map((d) => [d.id, d.label]),
) as Record<Platform, string>;

export function isKnownPlatform(value: string): value is Platform {
  return byId.has(value as Platform);
}

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function matchesPlatformUrl(platform: Platform, url: string): boolean {
  const def = getPlatformDefinition(platform);
  if (!isHttpUrl(url)) return false;
  if (def.urlPatterns.length === 0) return true;
  return def.urlPatterns.some((re) => re.test(url));
}

/**
 * 媒体ごとの申告を検証。
 * - URL あり: 形式＋媒体パターン
 * - URL なし: allowHandleWithoutUrl かつ handleOrNote 必須
 */
export function validatePlatformPresence(
  presence: PlatformPresence,
): string | null {
  const def = getPlatformDefinition(presence.platform);
  const url = presence.url?.trim() ?? "";
  const note = presence.handleOrNote?.trim() ?? "";

  if (!url && !note) {
    return `${def.label}: URL か ID／プロフィール申告のいずれかを入力してください`;
  }

  if (url) {
    if (!isHttpUrl(url)) {
      return `${def.label}: 有効な URL（https://...）を入力してください`;
    }
    if (def.urlPatterns.length > 0 && !matchesPlatformUrl(presence.platform, url)) {
      return `${def.label}: 想定される URL 形式と一致しません（例: ${def.placeholder}）`;
    }
  } else if (!def.allowHandleWithoutUrl) {
    return `${def.label}: 公開プロフィール URL が必要です`;
  }

  return null;
}

export function platformsFromPresences(
  presences: readonly PlatformPresence[],
): Platform[] {
  return [...new Set(presences.map((p) => p.platform))];
}
