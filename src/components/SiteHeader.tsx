import Link from "next/link";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        {/* SVG は next/image 最適化対象外のため静的配置 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.svg"
          alt=""
          width={36}
          height={36}
          className={styles.brandMark}
        />
        <span>御当地Vライバー</span>
      </Link>
      <nav className={styles.nav} aria-label="メイン">
        <Link href="/">地図で探す</Link>
        <Link href="/prefectures">都道府県一覧</Link>
        <Link href="/apply" className={styles.cta}>
          掲載申請
        </Link>
      </nav>
    </header>
  );
}
