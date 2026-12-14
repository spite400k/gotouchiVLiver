"use client";

import type { Platform } from "@/types/vliver";
import { PLATFORM_LABELS } from "@/types/vliver";
import styles from "./SearchFilters.module.css";

type SearchFiltersProps = {
  query: string;
  platform: Platform | "";
  tag: string;
  tags: string[];
  onQueryChange: (value: string) => void;
  onPlatformChange: (value: Platform | "") => void;
  onTagChange: (value: string) => void;
};

const PLATFORM_OPTIONS = Object.entries(PLATFORM_LABELS) as [Platform, string][];

export function SearchFilters({
  query,
  platform,
  tag,
  tags,
  onQueryChange,
  onPlatformChange,
  onTagChange,
}: SearchFiltersProps) {
  return (
    <div className={styles.filters} data-testid="search-filters">
      <label className={styles.field}>
        <span className={styles.label}>名前・タグ検索</span>
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="例: 歌、ゲーム、オーロラ"
          className={styles.input}
          data-testid="search-query"
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>プラットフォーム</span>
        <select
          value={platform}
          onChange={(e) => onPlatformChange(e.target.value as Platform | "")}
          className={styles.select}
          data-testid="filter-platform"
        >
          <option value="">すべて</option>
          {PLATFORM_OPTIONS.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span className={styles.label}>タグ</span>
        <select
          value={tag}
          onChange={(e) => onTagChange(e.target.value)}
          className={styles.select}
          data-testid="filter-tag"
        >
          <option value="">すべて</option>
          {tags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
