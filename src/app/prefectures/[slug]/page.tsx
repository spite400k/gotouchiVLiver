import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VLiverExplorer } from "@/components/VLiverExplorer";
import { PREFECTURES, getPrefectureBySlug } from "@/data/prefectures";
import { getPublishedCatalog } from "@/lib/catalog";
import { filterVLivers } from "@/lib/filter";
import { LOCAL_TAGS } from "@/types/vliver";
import styles from "../../page.module.css";
import pageStyles from "./page.module.css";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PREFECTURES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pref = getPrefectureBySlug(slug);
  if (!pref) {
    return { title: "都道府県が見つかりません" };
  }
  return {
    title: `${pref.name}の Vライバー / VTuber`,
    description: `${pref.name}（${pref.region}）で活動する Vライバー / VTuber を探せます。ご当地タグ（地元ネタ・方言・ご当地グルメなど）で絞り込み可能。`,
    openGraph: {
      title: `${pref.name}の Vライバー | 御当地Vライバー`,
      description: `${pref.name}の配信者を地図と一覧から探せます。`,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `御当地Vライバー — ${pref.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pref.name}の Vライバー | 御当地Vライバー`,
      description: `${pref.name}の配信者を地図と一覧から探せます。`,
      images: ["/og.png"],
    },
  };
}

export default async function PrefecturePage({ params }: PageProps) {
  const { slug } = await params;
  const pref = getPrefectureBySlug(slug);
  if (!pref) notFound();

  const catalog = await getPublishedCatalog();
  const inPref = filterVLivers(catalog, { prefectureCode: pref.code });

  return (
    <main className={styles.main}>
      <div className={styles.atmosphere} aria-hidden="true" />
      <header className={styles.hero}>
        <p className={styles.kicker}>{pref.region}</p>
        <h1 className={styles.brand}>{pref.name}</h1>
        <p className={styles.lead}>
          {pref.name}の Vライバー / VTuber 一覧です。現在 {inPref.length}{" "}
          件が公開中。ご当地タグ（
          {LOCAL_TAGS.slice(0, 4).join("・")}
          など）で横断検索できます。
        </p>
        <p className={pageStyles.crumbs}>
          <Link href="/">地図トップ</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/prefectures">都道府県一覧</Link>
          <span aria-hidden="true"> / </span>
          <span>{pref.name}</span>
        </p>
      </header>
      <VLiverExplorer catalog={catalog} initialPrefectureCode={pref.code} />
    </main>
  );
}
