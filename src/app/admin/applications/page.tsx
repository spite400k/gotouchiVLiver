import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminApplicationsClient } from "@/components/admin/AdminApplicationsClient";
import { isAdminAuthenticated } from "@/lib/admin/request-auth";
import { getApplicationStore } from "@/lib/applications/store";
import type { PublicationStatus } from "@/types/vliver";
import styles from "../admin.module.css";

export const metadata: Metadata = {
  title: "申請管理",
  robots: { index: false, follow: false },
};

type PageProps = {
  searchParams: Promise<{ status?: string }>;
};

const VALID: PublicationStatus[] = [
  "pending",
  "published",
  "rejected",
  "draft",
];

export default async function AdminApplicationsPage({ searchParams }: PageProps) {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const params = await searchParams;
  const statusParam = params.status;
  const currentStatus =
    statusParam && VALID.includes(statusParam as PublicationStatus)
      ? (statusParam as PublicationStatus)
      : statusParam === "all"
        ? "all"
        : "pending";

  const apps = await getApplicationStore().list();
  const filtered =
    currentStatus === "all"
      ? apps
      : apps.filter((a) => a.status === currentStatus);
  filtered.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>申請管理</h1>
        <p className={styles.lead}>
          審査待ちの申請を確認し、承認／却下／非公開／削除できます。承認されたものだけが地図・一覧に公開されます。
        </p>
      </header>
      <AdminApplicationsClient
        applications={filtered}
        currentStatus={currentStatus}
      />
    </main>
  );
}
