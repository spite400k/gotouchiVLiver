import { cookies } from "next/headers";
import {
  ADMIN_SESSION_COOKIE,
  isAdminConfigured,
  verifyAdminSessionToken,
} from "@/lib/admin/auth";

export async function requireAdminSession(): Promise<
  { ok: true } | { ok: false; status: number; message: string }
> {
  if (!isAdminConfigured()) {
    return {
      ok: false,
      status: 503,
      message: "管理者パスワードが設定されていません",
    };
  }
  const jar = await cookies();
  const token = jar.get(ADMIN_SESSION_COOKIE)?.value;
  if (!verifyAdminSessionToken(token)) {
    return { ok: false, status: 401, message: "認証が必要です" };
  }
  return { ok: true };
}

export async function isAdminAuthenticated(): Promise<boolean> {
  if (!isAdminConfigured()) return false;
  const jar = await cookies();
  return verifyAdminSessionToken(jar.get(ADMIN_SESSION_COOKIE)?.value);
}
