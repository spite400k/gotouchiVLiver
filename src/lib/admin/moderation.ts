import { getApplicationStore } from "@/lib/applications/store";
import { applicationToVLiver } from "@/lib/applications/to-vliver";
import type { ApplicationRecord } from "@/types/application";
import type { PublicationStatus, VLiver } from "@/types/vliver";

export type ModerationAction =
  | "approve"
  | "reject"
  | "unpublish"
  | "delete";

const ACTION_STATUS: Record<Exclude<ModerationAction, "delete">, PublicationStatus> = {
  approve: "published",
  reject: "rejected",
  unpublish: "draft",
};

/**
 * 管理画面用の申請ビュー（連絡先は管理者のみ）。
 * 公開カタログ変換では contactEmail を含めない（applicationToVLiver）。
 */
export function toAdminApplicationView(app: ApplicationRecord) {
  return {
    ...app,
    publicPreview: applicationToVLiver({ ...app, status: "published" }),
  };
}

export async function moderateApplication(
  id: string,
  action: ModerationAction,
  reviewNote?: string,
): Promise<
  | { ok: true; application?: ApplicationRecord; deleted?: boolean }
  | { ok: false; message: string }
> {
  const store = getApplicationStore();
  const current = await store.findById(id);
  if (!current) {
    return { ok: false, message: "申請が見つかりません" };
  }

  if (action === "delete") {
    const removed = await store.remove(id);
    if (!removed) return { ok: false, message: "削除に失敗しました" };
    return { ok: true, deleted: true };
  }

  if (action === "reject") {
    const note = reviewNote?.trim();
    if (!note) {
      return { ok: false, message: "却下理由を入力してください" };
    }
  }

  if (action === "approve" && current.status === "published") {
    return { ok: true, application: current };
  }

  if (action === "unpublish" && current.status !== "published") {
    return {
      ok: false,
      message: "公開中の申請のみ非公開にできます",
    };
  }

  const nextStatus = ACTION_STATUS[action];
  const updated = await store.updateStatus(
    id,
    nextStatus,
    action === "reject" ? reviewNote?.trim() : reviewNote?.trim() || current.reviewNote,
  );
  if (!updated) return { ok: false, message: "更新に失敗しました" };
  return { ok: true, application: updated };
}

/** 公開反映の確認用: 承認後にカタログへ載る形式か */
export function toPublishedCatalogEntry(app: ApplicationRecord): VLiver | null {
  if (app.status !== "published") return null;
  const entry = applicationToVLiver(app);
  // 公開側に連絡先を絶対に載せない
  return {
    ...entry,
    // contactEmail は VLiver に存在しないが念のため
  };
}
