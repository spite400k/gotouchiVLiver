"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getPrefectureName } from "@/data/prefectures";
import { getPlatformLabel } from "@/data/platforms";
import type { ApplicationRecord } from "@/types/application";
import type { PublicationStatus } from "@/types/vliver";
import styles from "@/app/admin/admin.module.css";

type Props = {
  applications: ApplicationRecord[];
  currentStatus: PublicationStatus | "all";
};

const FILTERS: Array<{ key: PublicationStatus | "all"; label: string }> = [
  { key: "pending", label: "審査待ち" },
  { key: "published", label: "公開中" },
  { key: "rejected", label: "却下" },
  { key: "draft", label: "非公開" },
  { key: "all", label: "すべて" },
];

function statusClass(status: PublicationStatus): string {
  if (status === "pending") return styles.statusPending;
  if (status === "published") return styles.statusPublished;
  if (status === "rejected") return styles.statusRejected;
  return styles.statusDraft;
}

function statusLabel(status: PublicationStatus): string {
  switch (status) {
    case "pending":
      return "審査待ち";
    case "published":
      return "公開中";
    case "rejected":
      return "却下";
    case "draft":
      return "非公開";
    default:
      return status;
  }
}

export function AdminApplicationsClient({
  applications,
  currentStatus,
}: Props) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function logout() {
    setLoggingOut(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.filters}>
          {FILTERS.map((f) => (
            <Link
              key={f.key}
              href={
                f.key === "all"
                  ? "/admin/applications"
                  : `/admin/applications?status=${f.key}`
              }
              className={`${styles.chip} ${currentStatus === f.key ? styles.chipActive : ""}`}
              data-testid={`admin-filter-${f.key}`}
            >
              {f.label}
            </Link>
          ))}
        </div>
        <button
          type="button"
          className={styles.logout}
          onClick={logout}
          disabled={loggingOut}
          data-testid="admin-logout"
        >
          ログアウト
        </button>
      </div>

      {applications.length === 0 ? (
        <p className={styles.empty} data-testid="admin-empty">
          該当する申請はありません
        </p>
      ) : (
        <ul className={styles.list} data-testid="admin-application-list">
          {applications.map((app) => (
            <li key={app.id}>
              <Link
                href={`/admin/applications/${app.id}`}
                className={styles.card}
                data-testid={`admin-app-${app.id}`}
              >
                <div className={styles.cardHead}>
                  <h2 className={styles.name}>{app.name}</h2>
                  <span
                    className={`${styles.status} ${statusClass(app.status)}`}
                  >
                    {statusLabel(app.status)}
                  </span>
                </div>
                <p className={styles.meta}>
                  {getPrefectureName(app.prefectureCode)} ／{" "}
                  {app.platforms.map(getPlatformLabel).join("・")} ／{" "}
                  {new Date(app.createdAt).toLocaleString("ja-JP")}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
