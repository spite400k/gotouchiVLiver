import { VLiverExplorer } from "@/components/VLiverExplorer";
import { getPublishedCatalog } from "@/lib/catalog";
import styles from "./page.module.css";

export default async function HomePage() {
  const catalog = await getPublishedCatalog();

  return (
    <main className={styles.main}>
      <div className={styles.atmosphere} aria-hidden="true" />
      <header className={styles.hero}>
        <p className={styles.kicker}>地図で探すご当地配信者</p>
        <h1 className={styles.brand}>御当地Vライバー</h1>
        <p className={styles.lead}>
          日本地図をクリックして、都道府県ごとの Vライバー / VTuber
          を探せます。YouTube だけでなく IRIAM・ツイキャス・ミクチャなど配信媒体を問いません。活動地域は自己申告または公開情報に基づき、掲載は申請・承認制です。
        </p>
      </header>
      <VLiverExplorer catalog={catalog} />
      <footer className={styles.footer}>
        <p>
          公開データは、公式に確認できるチャンネル名・リンク・活動地域の情報、または審査承認済みの申請に限ります。
          配信媒体は YouTube／IRIAM／ツイキャス等を同列に扱います。「サンプル」表示のエントリはデモ用で実在しません。居住地の推測は行いません。
        </p>
      </footer>
    </main>
  );
}
