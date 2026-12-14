import { NextResponse } from "next/server";
import {
  moderateApplication,
  toAdminApplicationView,
  type ModerationAction,
} from "@/lib/admin/moderation";
import { requireAdminSession } from "@/lib/admin/request-auth";
import { getApplicationStore } from "@/lib/applications/store";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const auth = await requireAdminSession();
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, message: auth.message },
      { status: auth.status },
    );
  }

  const { id } = await context.params;
  const app = await getApplicationStore().findById(id);
  if (!app) {
    return NextResponse.json(
      { ok: false, message: "申請が見つかりません" },
      { status: 404 },
    );
  }

  return NextResponse.json({
    ok: true,
    application: toAdminApplicationView(app),
  });
}

export async function PATCH(request: Request, context: RouteContext) {
  const auth = await requireAdminSession();
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, message: auth.message },
      { status: auth.status },
    );
  }

  const { id } = await context.params;
  let body: { action?: string; reviewNote?: string };
  try {
    body = (await request.json()) as { action?: string; reviewNote?: string };
  } catch {
    return NextResponse.json(
      { ok: false, message: "JSON が不正です" },
      { status: 400 },
    );
  }

  const action = body.action as ModerationAction | undefined;
  if (
    action !== "approve" &&
    action !== "reject" &&
    action !== "unpublish" &&
    action !== "delete"
  ) {
    return NextResponse.json(
      { ok: false, message: "不正な操作です" },
      { status: 400 },
    );
  }

  const result = await moderateApplication(id, action, body.reviewNote);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, message: result.message },
      { status: 400 },
    );
  }

  if (result.deleted) {
    return NextResponse.json({ ok: true, deleted: true });
  }

  return NextResponse.json({
    ok: true,
    application: toAdminApplicationView(result.application!),
  });
}
