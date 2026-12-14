import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { isAdminAuthenticated } from "@/lib/admin/request-auth";
import { isAdminConfigured } from "@/lib/admin/auth";
import styles from "../admin.module.css";

export const metadata: Metadata = {
  title: "管理者ログイン",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) {
    redirect("/admin/applications");
  }

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>管理者ログイン</h1>
        <p className={styles.lead}>
          掲載申請の審査用画面です。一般公開ページではありません。
        </p>
      </header>
      {!isAdminConfigured() ? (
        <p className={styles.warn} role="alert">
          ADMIN_PASSWORD が未設定です。ローカルは .env.local、公開環境は Cursor の App
          Secrets で設定してください。
        </p>
      ) : (
        <AdminLoginForm />
      )}
    </main>
  );
}
