import { VLiverExplorer } from "@/components/VLiverExplorer";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <main className={styles.main}>
      <div className={styles.atmosphere} aria-hidden="true" />
      <header className={styles.hero}>
        <p className={styles.kicker}>地図で探すご当地配信者</p>
        <h1 className={styles.brand}>御当地Vライバー</h1>
        <p className={styles.lead}>
          日本地図をクリックして、都道府県ごとの Vライバー / VTuber
          を探せます。活動地域は自己申告ベースのサンプルです。
        </p>
      </header>
      <VLiverExplorer />
      <footer className={styles.footer}>
        <p>
          掲載データは架空のサンプルです。実在の個人情報は含みません。将来の登録申請フォーム追加を見据えた構造で管理しています。
        </p>
      </footer>
    </main>
  );
}
