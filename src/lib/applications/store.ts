import { promises as fs } from "fs";
import path from "path";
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
}

function createId(): string {
  return `app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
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
    const now = new Date().toISOString();
    const record: ApplicationRecord = {
      id: createId(),
      name: data.name,
      prefectureCode: data.prefectureCode,
      platforms: data.platforms,
      primaryUrl: data.primaryUrl,
      extraLinks: data.extraLinks,
      tags: data.tags,
      localTags: data.localTags,
      introduction: data.introduction,
      contactEmail: data.contactEmail,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    };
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
}

/** メモリ実装（テスト用） */
export class MemoryApplicationStore implements ApplicationStore {
  private records: ApplicationRecord[] = [];

  async create(data: ValidatedApplication): Promise<ApplicationRecord> {
    const now = new Date().toISOString();
    const record: ApplicationRecord = {
      id: createId(),
      name: data.name,
      prefectureCode: data.prefectureCode,
      platforms: data.platforms,
      primaryUrl: data.primaryUrl,
      extraLinks: data.extraLinks,
      tags: data.tags,
      localTags: data.localTags,
      introduction: data.introduction,
      contactEmail: data.contactEmail,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    };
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
}

const DEFAULT_PATH = path.join(
  process.cwd(),
  "data",
  "applications",
  "applications.json",
);

let defaultStore: ApplicationStore | undefined;

export function getApplicationStore(): ApplicationStore {
  if (!defaultStore) {
    defaultStore = new FileApplicationStore(DEFAULT_PATH);
  }
  return defaultStore;
}

/** テスト用に差し替え */
export function setApplicationStoreForTest(store: ApplicationStore | undefined) {
  defaultStore = store;
}
