import { PREFECTURES } from "@/data/prefectures";
import type {
  ApplicationInput,
  ApplicationValidationError,
} from "@/types/application";
import { LOCAL_TAGS, PLATFORM_LABELS } from "@/types/vliver";
import type { LocalTag, Platform, PrefectureCode } from "@/types/vliver";

const PLATFORM_KEYS = Object.keys(PLATFORM_LABELS) as Platform[];
const PREFECTURE_CODES = new Set(PREFECTURES.map((p) => p.code));
const LOCAL_TAG_SET = new Set<string>(LOCAL_TAGS);

const MAX_NAME = 80;
const MAX_INTRO = 1000;
const MAX_TAGS = 12;
const MAX_EXTRA_LINKS = 5;

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export interface ValidatedApplication {
  name: string;
  prefectureCode: PrefectureCode;
  platforms: Platform[];
  primaryUrl: string;
  extraLinks: string[];
  tags: string[];
  localTags: LocalTag[];
  introduction: string;
  contactEmail?: string;
}

export function validateApplicationInput(
  input: ApplicationInput,
): { ok: true; data: ValidatedApplication } | { ok: false; errors: ApplicationValidationError[] } {
  const errors: ApplicationValidationError[] = [];

  // ハニーポット: 埋まっていたら「成功」風にしつつ弾くのは API 側でも可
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

  const platforms = Array.isArray(input.platforms)
    ? input.platforms.map((p) => String(p).trim()).filter(Boolean)
    : [];
  if (platforms.length === 0) {
    errors.push({
      field: "platforms",
      message: "プラットフォームを1つ以上選んでください",
    });
  }
  const invalidPlatform = platforms.find(
    (p) => !PLATFORM_KEYS.includes(p as Platform),
  );
  if (invalidPlatform) {
    errors.push({
      field: "platforms",
      message: `不明なプラットフォームです: ${invalidPlatform}`,
    });
  }

  const primaryUrl = (input.primaryUrl ?? "").trim();
  if (!primaryUrl) {
    errors.push({
      field: "primaryUrl",
      message: "主な活動リンク（URL）を入力してください",
    });
  } else if (!isValidUrl(primaryUrl)) {
    errors.push({
      field: "primaryUrl",
      message: "有効な URL（https://...）を入力してください",
    });
  }

  const extraLinks = (input.extraLinks ?? "")
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (extraLinks.length > MAX_EXTRA_LINKS) {
    errors.push({
      field: "extraLinks",
      message: `追加リンクは${MAX_EXTRA_LINKS}件以内にしてください`,
    });
  }
  for (const link of extraLinks) {
    if (!isValidUrl(link)) {
      errors.push({
        field: "extraLinks",
        message: `無効な追加リンクがあります: ${link}`,
      });
      break;
    }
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

  return {
    ok: true,
    data: {
      name,
      prefectureCode: prefectureCode as PrefectureCode,
      platforms: platforms as Platform[],
      primaryUrl,
      extraLinks,
      tags,
      localTags: localTags as LocalTag[],
      introduction,
      contactEmail: contactEmail || undefined,
    },
  };
}
