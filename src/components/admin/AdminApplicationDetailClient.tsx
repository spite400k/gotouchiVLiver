"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getPrefectureName } from "@/data/prefectures";
import { getPlatformLabel } from "@/data/platforms";
import type { ApplicationRecord } from "@/types/application";
import styles from "@/app/admin/admin.module.css";

type Props = {
  application: ApplicationRecord;
};

export function AdminApplicationDetailClient({ application }: Props) {
  const router = useRouter();
  const [reviewNote, setReviewNote] = useState(application.reviewNote ?? "");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function run(
    action: "approve" | "reject" | "unpublish" | "delete",
  ) {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/applications/${application.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, reviewNote }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        message?: string;
        deleted?: boolean;
      };
      if (!res.ok || !json.ok) {
        setMessage(json.message ?? "操作に失敗しました");
        return;
      }
      if (json.deleted) {
        router.replace("/admin/applications");
        router.refresh();
        return;
      }
      setMessage(
        action === "approve"
          ? "承認し、公開カタログへ反映しました"
          : action === "reject"
            ? "却下しました"
            : "非公開にしました",
      );
      router.refresh();
    } catch {
      setMessage("通信エラーが発生しました");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.detail} data-testid="admin-application-detail">
      <Link href="/admin/applications" className={styles.back}>
        ← 一覧へ
      </Link>

      <section className={styles.panel}>
        <h2 className={styles.panelTitle}>{application.name}</h2>
        <dl className={styles.kv}>
          <div>
            <dt>状態</dt>
            <dd data-testid="admin-detail-status">{application.status}</dd>
          </div>
          <div>
            <dt>都道府県</dt>
            <dd>{getPrefectureName(application.prefectureCode)}</dd>
          </div>
          <div>
            <dt>媒体</dt>
            <dd>
              {application.presences.map((p) => (
                <div key={p.platform}>
                  {getPlatformLabel(p.platform)}
                  {p.url ? ` — ${p.url}` : ""}
                  {p.handleOrNote ? ` — ${p.handleOrNote}` : ""}
                </div>
              ))}
            </dd>
          </div>
          <div>
            <dt>自己紹介</dt>
            <dd>{application.introduction}</dd>
          </div>
          <div>
            <dt>タグ</dt>
            <dd>
              {[...(application.localTags ?? []), ...application.tags].join(
                " / ",
              ) || "（なし）"}
            </dd>
          </div>
          <div>
            <dt>連絡先</dt>
            <dd>{application.contactEmail || "（未入力・公開しません）"}</dd>
          </div>
          <div>
            <dt>申請日時</dt>
            <dd>{new Date(application.createdAt).toLocaleString("ja-JP")}</dd>
          </div>
          {application.reviewNote ? (
            <div>
              <dt>審査メモ</dt>
              <dd>{application.reviewNote}</dd>
            </div>
          ) : null}
        </dl>
      </section>

      <section className={styles.panel}>
        <h2 className={styles.panelTitle}>審査操作</h2>
        <label>
          <span className={styles.meta}>却下理由／メモ</span>
          <textarea
            className={styles.textarea}
            value={reviewNote}
            onChange={(e) => setReviewNote(e.target.value)}
            data-testid="admin-review-note"
          />
        </label>
        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.button} ${styles.buttonPrimary}`}
            disabled={busy || application.status === "published"}
            onClick={() => run("approve")}
            data-testid="admin-approve"
          >
            承認して公開
          </button>
          <button
            type="button"
            className={styles.button}
            disabled={busy || application.status === "rejected"}
            onClick={() => run("reject")}
            data-testid="admin-reject"
          >
            却下
          </button>
          <button
            type="button"
            className={styles.button}
            disabled={busy || application.status !== "published"}
            onClick={() => run("unpublish")}
            data-testid="admin-unpublish"
          >
            非公開に戻す
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.buttonDanger}`}
            disabled={busy}
            onClick={() => {
              if (
                window.confirm(
                  "この申請を完全に削除します。削除依頼対応用です。よろしいですか？",
                )
              ) {
                void run("delete");
              }
            }}
            data-testid="admin-delete"
          >
            削除
          </button>
        </div>
        {message ? (
          <p className={styles.meta} role="status" data-testid="admin-action-message">
            {message}
          </p>
        ) : null}
      </section>
    </div>
  );
}
