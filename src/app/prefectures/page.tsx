import type { Metadata } from "next";
import Link from "next/link";
import { PREFECTURES } from "@/data/prefectures";
import { getPublishedCatalog } from "@/lib/catalog";
import { countByPrefecture } from "@/lib/filter";
import styles from "../page.module.css";
import listStyles from "./page.module.css";

export const metadata: Metadata = {
  title: "都道府県一覧",
  description: "都道府県ごとの Vライバー / VTuber ページ一覧。",
};

export default async function PrefecturesIndexPage() {
  const catalog = await getPublishedCatalog();
  const counts = countByPrefecture(catalog);

  const byRegion = PREFECTURES.reduce<Record<string, typeof PREFECTURES>>(
    (acc, pref) => {
      acc[pref.region] = acc[pref.region] ?? [];
      acc[pref.region]!.push(pref);
      return acc;
    },
    {},
  );

  return (
    <main className={styles.main}>
      <div className={styles.atmosphere} aria-hidden="true" />
      <header className={styles.hero}>
        <p className={styles.kicker}>都道府県から探す</p>
        <h1 className={styles.brand}>都道府県一覧</h1>
        <p className={styles.lead}>
          各都道府県ページでは、ご当地タグ付きの一覧と地図への導線があります。
        </p>
      </header>

      <div className={listStyles.regions}>
        {Object.entries(byRegion).map(([region, prefs]) => (
          <section key={region} className={listStyles.region}>
            <h2 className={listStyles.regionTitle}>{region}</h2>
            <ul className={listStyles.list}>
              {prefs.map((p) => (
                <li key={p.code}>
                  <Link href={`/prefectures/${p.slug}`} className={listStyles.link}>
                    <span>{p.name}</span>
                    <span className={listStyles.count}>
                      {counts[p.code] ?? 0}人
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
