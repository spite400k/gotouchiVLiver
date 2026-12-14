import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { AdminApplicationDetailClient } from "@/components/admin/AdminApplicationDetailClient";
import { isAdminAuthenticated } from "@/lib/admin/request-auth";
import { getApplicationStore } from "@/lib/applications/store";
import styles from "../../admin.module.css";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "申請詳細",
  robots: { index: false, follow: false },
};

export default async function AdminApplicationDetailPage({ params }: PageProps) {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const app = await getApplicationStore().findById(id);
  if (!app) notFound();

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>申請詳細</h1>
        <p className={styles.lead}>
          連絡先は管理者のみ閲覧できます。公開カタログには含まれません。
        </p>
      </header>
      <AdminApplicationDetailClient application={app} />
    </main>
  );
}
