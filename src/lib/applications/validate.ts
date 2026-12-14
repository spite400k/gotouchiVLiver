import { PREFECTURES } from "@/data/prefectures";
import {
  isKnownPlatform,
  platformsFromPresences,
  validatePlatformPresence,
  type PlatformPresence,
} from "@/data/platforms";
import type {
  ApplicationInput,
  ApplicationValidationError,
} from "@/types/application";
import { LOCAL_TAGS } from "@/types/vliver";
import type { LocalTag, Platform, PrefectureCode } from "@/types/vliver";

const PREFECTURE_CODES = new Set(PREFECTURES.map((p) => p.code));
const LOCAL_TAG_SET = new Set<string>(LOCAL_TAGS);

const MAX_NAME = 80;
const MAX_INTRO = 1000;
const MAX_TAGS = 12;

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export interface ValidatedApplication {
  name: string;
  prefectureCode: PrefectureCode;
  platforms: Platform[];
  presences: PlatformPresence[];
  tags: string[];
  localTags: LocalTag[];
  introduction: string;
  contactEmail?: string;
}

function normalizePresences(input: ApplicationInput): PlatformPresence[] {
  if (Array.isArray(input.presences) && input.presences.length > 0) {
    return input.presences.map((p) => ({
      platform: String(p.platform).trim() as Platform,
      url: p.url?.trim() || undefined,
      handleOrNote: p.handleOrNote?.trim() || undefined,
    }));
  }

  // 旧形式: platforms + primaryUrl
  const platforms = Array.isArray(input.platforms)
    ? input.platforms.map((p) => String(p).trim()).filter(Boolean)
    : [];
  const primaryUrl = (input.primaryUrl ?? "").trim();
  if (platforms.length === 0) return [];

  return platforms.map((platform, index) => ({
    platform: platform as Platform,
    url: index === 0 ? primaryUrl || undefined : undefined,
    handleOrNote: undefined,
  }));
}

export function validateApplicationInput(
  input: ApplicationInput,
):
  | { ok: true; data: ValidatedApplication }
  | { ok: false; errors: ApplicationValidationError[] } {
  const errors: ApplicationValidationError[] = [];

  if (input.website && input.website.trim() !== "") {
    return {
      ok: false,
      errors: [{ field: "website", message: "不正な送信です" }],
    };
  }

  const name = (input.name ?? "").trim();
  if (!name) {
    errors.push({ field: "name", message: "名前を入力してください" });
  } else if (name.length > MAX_NAME) {
    errors.push({
      field: "name",
      message: `名前は${MAX_NAME}文字以内にしてください`,
    });
  }

  const prefectureCode = (input.prefectureCode ?? "").trim();
  if (!PREFECTURE_CODES.has(prefectureCode as PrefectureCode)) {
    errors.push({
      field: "prefectureCode",
      message: "活動地域（都道府県）を選択してください",
    });
  }

  const rawPresences = normalizePresences(input);
  if (rawPresences.length === 0) {
    errors.push({
      field: "presences",
      message: "配信媒体を1つ以上選んでください",
    });
  }

  const seen = new Set<string>();
  for (const presence of rawPresences) {
    if (!isKnownPlatform(presence.platform)) {
      errors.push({
        field: "presences",
        message: `不明な媒体です: ${presence.platform}`,
      });
      continue;
    }
    if (seen.has(presence.platform)) {
      errors.push({
        field: `presence.${presence.platform}`,
        message: "同じ媒体が重複しています",
      });
      continue;
    }
    seen.add(presence.platform);

    const message = validatePlatformPresence(presence);
    if (message) {
      errors.push({
        field: `presence.${presence.platform}`,
        message,
      });
    }
  }

  const hasPublicPointer = rawPresences.some(
    (p) => Boolean(p.url?.trim()) || Boolean(p.handleOrNote?.trim()),
  );
  if (rawPresences.length > 0 && !hasPublicPointer) {
    errors.push({
      field: "presences",
      message: "いずれかの媒体に公開 URL または ID／プロフィール申告が必要です",
    });
  }

  const tags = (input.tags ?? "")
    .split(/[,、]/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (tags.length > MAX_TAGS) {
    errors.push({
      field: "tags",
      message: `タグは${MAX_TAGS}個以内にしてください`,
    });
  }

  const localTags = (input.localTags ?? [])
    .map((t) => String(t).trim())
    .filter(Boolean);
  for (const tag of localTags) {
    if (!LOCAL_TAG_SET.has(tag)) {
      errors.push({
        field: "localTags",
        message: `不明なご当地タグです: ${tag}`,
      });
      break;
    }
  }

  const introduction = (input.introduction ?? "").trim();
  if (!introduction) {
    errors.push({
      field: "introduction",
      message: "自己紹介を入力してください",
    });
  } else if (introduction.length > MAX_INTRO) {
    errors.push({
      field: "introduction",
      message: `自己紹介は${MAX_INTRO}文字以内にしてください`,
    });
  }

  const contactEmail = (input.contactEmail ?? "").trim();
  if (contactEmail && !isValidEmail(contactEmail)) {
    errors.push({
      field: "contactEmail",
      message: "連絡先メールの形式が正しくありません",
    });
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  const presences = rawPresences as PlatformPresence[];

  return {
    ok: true,
    data: {
      name,
      prefectureCode: prefectureCode as PrefectureCode,
      platforms: platformsFromPresences(presences),
      presences,
      tags,
      localTags: localTags as LocalTag[],
      introduction,
      contactEmail: contactEmail || undefined,
    },
  };
}
