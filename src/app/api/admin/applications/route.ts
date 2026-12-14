import { NextResponse } from "next/server";
import { toAdminApplicationView } from "@/lib/admin/moderation";
import { requireAdminSession } from "@/lib/admin/request-auth";
import { getApplicationStore } from "@/lib/applications/store";
import type { PublicationStatus } from "@/types/vliver";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const auth = await requireAdminSession();
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, message: auth.message },
      { status: auth.status },
    );
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") as PublicationStatus | null;

  const apps = await getApplicationStore().list();
  const filtered = status
    ? apps.filter((a) => a.status === status)
    : apps;

  filtered.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return NextResponse.json({
    ok: true,
    applications: filtered.map(toAdminApplicationView),
  });
}
