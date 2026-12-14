import { NextResponse } from "next/server";
import { getApplicationStore } from "@/lib/applications/store";
import { validateApplicationInput } from "@/lib/applications/validate";
import type { ApplicationInput } from "@/types/application";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: ApplicationInput;
  try {
    body = (await request.json()) as ApplicationInput;
  } catch {
    return NextResponse.json(
      { ok: false, errors: [{ field: "body", message: "JSON が不正です" }] },
      { status: 400 },
    );
  }

  // ハニーポット: ボットには成功を装って保存しない
  if (body.website && body.website.trim() !== "") {
    return NextResponse.json({
      ok: true,
      id: "ignored",
      status: "pending",
      message: "申請を受け付けました。審査後に公開されます。",
    });
  }

  const result = validateApplicationInput(body);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, errors: result.errors },
      { status: 400 },
    );
  }

  const record = await getApplicationStore().create(result.data);

  return NextResponse.json(
    {
      ok: true,
      id: record.id,
      status: record.status,
      message: "申請を受け付けました。審査後に公開されます。",
    },
    { status: 201 },
  );
}
