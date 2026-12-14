import { promises as fs } from "fs";
import path from "path";
import { DbApplicationStore } from "@/lib/applications/db-store";
import type { ApplicationRecord } from "@/types/application";
import type { ValidatedApplication } from "@/lib/applications/validate";

/**
 * 申請の永続化抽象。
 * 将来 DB / GitHub Issue などに差し替えやすいよう interface を分離する。
 */
export interface ApplicationStore {
  create(data: ValidatedApplication): Promise<ApplicationRecord>;
  list(): Promise<ApplicationRecord[]>;
  findById(id: string): Promise<ApplicationRecord | undefined>;
  updateStatus(
    id: string,
    status: ApplicationRecord["status"],
    reviewNote?: string,
  ): Promise<ApplicationRecord | undefined>;
  /** 削除依頼等でレコード自体を除去 */
  remove(id: string): Promise<boolean>;
}

function createId(): string {
  return `app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function toRecord(data: ValidatedApplication): ApplicationRecord {
  const now = new Date().toISOString();
  const firstUrl = data.presences.find((p) => p.url)?.url;
  return {
    id: createId(),
    name: data.name,
    prefectureCode: data.prefectureCode,
    platforms: data.platforms,
    presences: data.presences,
    primaryUrl: firstUrl,
    extraLinks: data.presences
      .filter((p) => p.url && p.url !== firstUrl)
      .map((p) => p.url!),
    tags: data.tags,
    localTags: data.localTags,
    introduction: data.introduction,
    contactEmail: data.contactEmail,
    status: "pending",
    createdAt: now,
    updatedAt: now,
  };
}

export class FileApplicationStore implements ApplicationStore {
  constructor(private readonly filePath: string) {}

  private async readAll(): Promise<ApplicationRecord[]> {
    try {
      const raw = await fs.readFile(this.filePath, "utf8");
      const parsed = JSON.parse(raw) as ApplicationRecord[];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      const err = error as NodeJS.ErrnoException;
      if (err.code === "ENOENT") return [];
      throw error;
    }
  }

  private async writeAll(records: ApplicationRecord[]): Promise<void> {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    await fs.writeFile(
      this.filePath,
      `${JSON.stringify(records, null, 2)}\n`,
      "utf8",
    );
  }

  async create(data: ValidatedApplication): Promise<ApplicationRecord> {
    const record = toRecord(data);
    const all = await this.readAll();
    all.push(record);
    await this.writeAll(all);
    return record;
  }

  async list(): Promise<ApplicationRecord[]> {
    return this.readAll();
  }

  async findById(id: string): Promise<ApplicationRecord | undefined> {
    const all = await this.readAll();
    return all.find((r) => r.id === id);
  }

  async updateStatus(
    id: string,
    status: ApplicationRecord["status"],
    reviewNote?: string,
  ): Promise<ApplicationRecord | undefined> {
    const all = await this.readAll();
    const index = all.findIndex((r) => r.id === id);
    if (index < 0) return undefined;
    const current = all[index]!;
    const updated: ApplicationRecord = {
      ...current,
      status,
      reviewNote: reviewNote ?? current.reviewNote,
      updatedAt: new Date().toISOString(),
    };
    all[index] = updated;
    await this.writeAll(all);
    return updated;
  }

  async remove(id: string): Promise<boolean> {
    const all = await this.readAll();
    const next = all.filter((r) => r.id !== id);
    if (next.length === all.length) return false;
    await this.writeAll(next);
    return true;
  }
}

/** メモリ実装（テスト用） */
export class MemoryApplicationStore implements ApplicationStore {
  private records: ApplicationRecord[] = [];

  async create(data: ValidatedApplication): Promise<ApplicationRecord> {
    const record = toRecord(data);
    this.records.push(record);
    return record;
  }

  async list(): Promise<ApplicationRecord[]> {
    return [...this.records];
  }

  async findById(id: string): Promise<ApplicationRecord | undefined> {
    return this.records.find((r) => r.id === id);
  }

  async updateStatus(
    id: string,
    status: ApplicationRecord["status"],
    reviewNote?: string,
  ): Promise<ApplicationRecord | undefined> {
    const index = this.records.findIndex((r) => r.id === id);
    if (index < 0) return undefined;
    const current = this.records[index]!;
    const updated: ApplicationRecord = {
      ...current,
      status,
      reviewNote: reviewNote ?? current.reviewNote,
      updatedAt: new Date().toISOString(),
    };
    this.records[index] = updated;
    return updated;
  }

  async remove(id: string): Promise<boolean> {
    const before = this.records.length;
    this.records = this.records.filter((r) => r.id !== id);
    return this.records.length < before;
  }
}

const DEFAULT_PATH = path.join(
  process.cwd(),
  "data",
  "applications",
  "applications.json",
);

let defaultStore: ApplicationStore | undefined;

/**
 * 公開環境ではディスクが揮発するため Postgres（DbApplicationStore）を使う。
 * APPLICATION_STORE=file で明示指定したときのみファイル実装に戻す。
 */
export function getApplicationStore(): ApplicationStore {
  if (!defaultStore) {
    if (process.env.APPLICATION_STORE === "file") {
      defaultStore = new FileApplicationStore(DEFAULT_PATH);
    } else {
      defaultStore = new DbApplicationStore();
    }
  }
  return defaultStore;
}

/** テスト用に差し替え */
export function setApplicationStoreForTest(store: ApplicationStore | undefined) {
  defaultStore = store;
}
