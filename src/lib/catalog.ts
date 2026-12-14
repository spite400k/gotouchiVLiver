import { VLIVER_SEED } from "@/data/vlivers";
import { getApplicationStore } from "@/lib/applications/store";
import { applicationToVLiver } from "@/lib/applications/to-vliver";
import type { VLiver } from "@/types/vliver";

/**
 * 公開カタログ = キュレーション済み published + 承認済み申請
 * （sample も published なら含めるが、UI で明示する）
 */
export async function getPublishedCatalog(): Promise<VLiver[]> {
  const fromSeed = VLIVER_SEED.filter((v) => v.status === "published");
  const apps = await getApplicationStore().list();
  const fromApps = apps
    .filter((a) => a.status === "published")
    .map(applicationToVLiver);
  return [...fromSeed, ...fromApps];
}

/** クライアント／SSR 共通でシードのみすぐ使う場合 */
export function getSeedCatalog(): VLiver[] {
  return VLIVER_SEED.filter((v) => v.status === "published");
}
