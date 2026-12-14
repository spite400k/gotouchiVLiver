import { sql } from "@/lib/db";
import type { ApplicationStore } from "@/lib/applications/store";
import type { ValidatedApplication } from "@/lib/applications/validate";
import type { ApplicationRecord } from "@/types/application";
import type { PlatformPresence } from "@/data/platforms";
import type {
  LocalTag,
  Platform,
  PrefectureCode,
  PublicationStatus,
} from "@/types/vliver";

type ApplicationRow = {
  id: string;
  name: string;
  prefecture_code: string;
  platforms: unknown;
  presences: unknown;
  primary_url: string | null;
  extra_links: unknown;
  tags: unknown;
  local_tags: unknown;
  introduction: string;
  contact_email: string | null;
  status: string;
  review_note: string | null;
  created_at: string | Date;
  updated_at: string | Date;
};

function createId(): string {
  return `app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function asArray<T>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[];
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value) as unknown;
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      return [];
    }
  }
  return [];
}

function toIso(value: string | Date): string {
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function rowToRecord(row: ApplicationRow): ApplicationRecord {
  return {
    id: row.id,
    name: row.name,
    prefectureCode: row.prefecture_code as PrefectureCode,
    platforms: asArray<Platform>(row.platforms),
    presences: asArray<PlatformPresence>(row.presences),
    primaryUrl: row.primary_url ?? undefined,
    extraLinks: asArray<string>(row.extra_links),
    tags: asArray<string>(row.tags),
    localTags: asArray<LocalTag>(row.local_tags),
    introduction: row.introduction,
    contactEmail: row.contact_email ?? undefined,
    status: row.status as PublicationStatus,
    reviewNote: row.review_note ?? undefined,
    createdAt: toIso(row.created_at),
    updatedAt: toIso(row.updated_at),
  };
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

/** Postgres / ローカル PGlite 向け ApplicationStore */
export class DbApplicationStore implements ApplicationStore {
  async create(data: ValidatedApplication): Promise<ApplicationRecord> {
    const record = toRecord(data);
    await sql(
      `insert into applications (
        id, name, prefecture_code, platforms, presences, primary_url, extra_links,
        tags, local_tags, introduction, contact_email, status, review_note, created_at, updated_at
      ) values (
        $1,$2,$3,$4::jsonb,$5::jsonb,$6,$7::jsonb,$8::jsonb,$9::jsonb,$10,$11,$12,$13,$14::timestamptz,$15::timestamptz
      )`,
      [
        record.id,
        record.name,
        record.prefectureCode,
        JSON.stringify(record.platforms),
        JSON.stringify(record.presences),
        record.primaryUrl ?? null,
        JSON.stringify(record.extraLinks ?? []),
        JSON.stringify(record.tags),
        JSON.stringify(record.localTags),
        record.introduction,
        record.contactEmail ?? null,
        record.status,
        record.reviewNote ?? null,
        record.createdAt,
        record.updatedAt,
      ],
    );
    return record;
  }

  async list(): Promise<ApplicationRecord[]> {
    const rows = await sql<ApplicationRow>(
      "select * from applications order by created_at desc",
    );
    return rows.map(rowToRecord);
  }

  async findById(id: string): Promise<ApplicationRecord | undefined> {
    const rows = await sql<ApplicationRow>(
      "select * from applications where id = $1 limit 1",
      [id],
    );
    return rows[0] ? rowToRecord(rows[0]) : undefined;
  }

  async updateStatus(
    id: string,
    status: ApplicationRecord["status"],
    reviewNote?: string,
  ): Promise<ApplicationRecord | undefined> {
    const current = await this.findById(id);
    if (!current) return undefined;
    const updatedAt = new Date().toISOString();
    const note = reviewNote ?? current.reviewNote ?? null;
    await sql(
      `update applications
       set status = $2, review_note = $3, updated_at = $4::timestamptz
       where id = $1`,
      [id, status, note, updatedAt],
    );
    return {
      ...current,
      status,
      reviewNote: note ?? undefined,
      updatedAt,
    };
  }

  async remove(id: string): Promise<boolean> {
    const rows = await sql<{ id: string }>(
      "delete from applications where id = $1 returning id",
      [id],
    );
    return rows.length > 0;
  }
}
