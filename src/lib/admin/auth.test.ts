import { afterEach, describe, expect, it } from "vitest";
import {
  createAdminSessionToken,
  isAdminConfigured,
  verifyAdminPassword,
  verifyAdminSessionToken,
} from "@/lib/admin/auth";

const ORIGINAL_PASSWORD = process.env.ADMIN_PASSWORD;
const ORIGINAL_SECRET = process.env.ADMIN_SESSION_SECRET;

afterEach(() => {
  if (ORIGINAL_PASSWORD === undefined) delete process.env.ADMIN_PASSWORD;
  else process.env.ADMIN_PASSWORD = ORIGINAL_PASSWORD;
  if (ORIGINAL_SECRET === undefined) delete process.env.ADMIN_SESSION_SECRET;
  else process.env.ADMIN_SESSION_SECRET = ORIGINAL_SECRET;
});

describe("admin auth", () => {
  it("パスワード未設定なら認証不可", () => {
    delete process.env.ADMIN_PASSWORD;
    expect(isAdminConfigured()).toBe(false);
    expect(verifyAdminPassword("anything")).toBe(false);
  });

  it("正しいパスワードのみ通す", () => {
    process.env.ADMIN_PASSWORD = "test-admin-pass";
    expect(isAdminConfigured()).toBe(true);
    expect(verifyAdminPassword("test-admin-pass")).toBe(true);
    expect(verifyAdminPassword("wrong")).toBe(false);
  });

  it("セッション Cookie トークンを発行・検証できる", () => {
    process.env.ADMIN_PASSWORD = "test-admin-pass";
    process.env.ADMIN_SESSION_SECRET = "session-secret-for-tests";
    const token = createAdminSessionToken(1_000_000);
    expect(verifyAdminSessionToken(token, 1_000_000)).toBe(true);
    expect(verifyAdminSessionToken(token, 1_000_000 + 13 * 60 * 60 * 1000)).toBe(
      false,
    );
    expect(verifyAdminSessionToken("tampered.token", 1_000_000)).toBe(false);
    expect(verifyAdminSessionToken(undefined)).toBe(false);
  });
});
