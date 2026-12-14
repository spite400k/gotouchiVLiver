import type { Metadata } from "next";
import { ApplicationForm } from "@/components/ApplicationForm";
import styles from "../page.module.css";
import applyStyles from "./page.module.css";

export const metadata: Metadata = {
  title: "掲載申請",
  description:
    "御当地Vライバーへの掲載申請フォーム。自己申告の活動地域と公開リンクをもとに審査します。",
};

export default function ApplyPage() {
  return (
    <main className={styles.main}>
      <div className={styles.atmosphere} aria-hidden="true" />
      <header className={styles.hero}>
        <p className={styles.kicker}>オープンな掲載申請</p>
        <h1 className={styles.brand}>掲載申請</h1>
        <p className={styles.lead}>
          活動名、都道府県（自己申告）、配信媒体ごとの公開 URL（または ID
          申告）を送ってください。YouTube 以外のアプリ専業も歓迎します。承認されたものだけが地図・一覧に公開されます。
        </p>
      </header>
      <div className={applyStyles.wrap}>
        <ApplicationForm />
      </div>
    </main>
  );
}
