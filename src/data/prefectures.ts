import type { Prefecture, PrefectureCode } from "@/types/vliver";

export const PREFECTURES: Prefecture[] = [
  { code: "01", name: "北海道", region: "北海道", slug: "hokkaido" },
  { code: "02", name: "青森県", region: "東北", slug: "aomori" },
  { code: "03", name: "岩手県", region: "東北", slug: "iwate" },
  { code: "04", name: "宮城県", region: "東北", slug: "miyagi" },
  { code: "05", name: "秋田県", region: "東北", slug: "akita" },
  { code: "06", name: "山形県", region: "東北", slug: "yamagata" },
  { code: "07", name: "福島県", region: "東北", slug: "fukushima" },
  { code: "08", name: "茨城県", region: "関東", slug: "ibaraki" },
  { code: "09", name: "栃木県", region: "関東", slug: "tochigi" },
  { code: "10", name: "群馬県", region: "関東", slug: "gunma" },
  { code: "11", name: "埼玉県", region: "関東", slug: "saitama" },
  { code: "12", name: "千葉県", region: "関東", slug: "chiba" },
  { code: "13", name: "東京都", region: "関東", slug: "tokyo" },
  { code: "14", name: "神奈川県", region: "関東", slug: "kanagawa" },
  { code: "15", name: "新潟県", region: "中部", slug: "niigata" },
  { code: "16", name: "富山県", region: "中部", slug: "toyama" },
  { code: "17", name: "石川県", region: "中部", slug: "ishikawa" },
  { code: "18", name: "福井県", region: "中部", slug: "fukui" },
  { code: "19", name: "山梨県", region: "中部", slug: "yamanashi" },
  { code: "20", name: "長野県", region: "中部", slug: "nagano" },
  { code: "21", name: "岐阜県", region: "中部", slug: "gifu" },
  { code: "22", name: "静岡県", region: "中部", slug: "shizuoka" },
  { code: "23", name: "愛知県", region: "中部", slug: "aichi" },
  { code: "24", name: "三重県", region: "近畿", slug: "mie" },
  { code: "25", name: "滋賀県", region: "近畿", slug: "shiga" },
  { code: "26", name: "京都府", region: "近畿", slug: "kyoto" },
  { code: "27", name: "大阪府", region: "近畿", slug: "osaka" },
  { code: "28", name: "兵庫県", region: "近畿", slug: "hyogo" },
  { code: "29", name: "奈良県", region: "近畿", slug: "nara" },
  { code: "30", name: "和歌山県", region: "近畿", slug: "wakayama" },
  { code: "31", name: "鳥取県", region: "中国", slug: "tottori" },
  { code: "32", name: "島根県", region: "中国", slug: "shimane" },
  { code: "33", name: "岡山県", region: "中国", slug: "okayama" },
  { code: "34", name: "広島県", region: "中国", slug: "hiroshima" },
  { code: "35", name: "山口県", region: "中国", slug: "yamaguchi" },
  { code: "36", name: "徳島県", region: "四国", slug: "tokushima" },
  { code: "37", name: "香川県", region: "四国", slug: "kagawa" },
  { code: "38", name: "愛媛県", region: "四国", slug: "ehime" },
  { code: "39", name: "高知県", region: "四国", slug: "kochi" },
  { code: "40", name: "福岡県", region: "九州", slug: "fukuoka" },
  { code: "41", name: "佐賀県", region: "九州", slug: "saga" },
  { code: "42", name: "長崎県", region: "九州", slug: "nagasaki" },
  { code: "43", name: "熊本県", region: "九州", slug: "kumamoto" },
  { code: "44", name: "大分県", region: "九州", slug: "oita" },
  { code: "45", name: "宮崎県", region: "九州", slug: "miyazaki" },
  { code: "46", name: "鹿児島県", region: "九州", slug: "kagoshima" },
  { code: "47", name: "沖縄県", region: "沖縄", slug: "okinawa" },
];

const byCode = new Map(PREFECTURES.map((p) => [p.code, p]));
const bySlug = new Map(PREFECTURES.map((p) => [p.slug, p]));

export function getPrefecture(code: PrefectureCode): Prefecture {
  const found = byCode.get(code);
  if (!found) {
    throw new Error(`Unknown prefecture code: ${code}`);
  }
  return found;
}

export function getPrefectureName(code: PrefectureCode): string {
  return getPrefecture(code).name;
}

export function getPrefectureBySlug(slug: string): Prefecture | undefined {
  return bySlug.get(slug);
}

export function getPrefecturePath(code: PrefectureCode): string {
  return `/prefectures/${getPrefecture(code).slug}`;
}
