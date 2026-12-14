"use client";

import { PLATFORM_DEFINITIONS, type Platform } from "@/data/platforms";
import type { LocalTag } from "@/types/vliver";
import styles from "./SearchFilters.module.css";

type SearchFiltersProps = {
  query: string;
  platform: Platform | "";
  tag: string;
  localTag: LocalTag | "";
  tags: string[];
  localTags: LocalTag[];
  onQueryChange: (value: string) => void;
  onPlatformChange: (value: Platform | "") => void;
  onTagChange: (value: string) => void;
  onLocalTagChange: (value: LocalTag | "") => void;
};

export function SearchFilters({
  query,
  platform,
  tag,
  localTag,
  tags,
  localTags,
  onQueryChange,
  onPlatformChange,
  onTagChange,
  onLocalTagChange,
}: SearchFiltersProps) {
  return (
    <div className={styles.filters} data-testid="search-filters">
      <label className={styles.field}>
        <span className={styles.label}>名前・タグ検索</span>
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="例: 観光、方言、IRIAM"
          className={styles.input}
          data-testid="search-query"
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>配信媒体</span>
        <select
          value={platform}
          onChange={(e) => onPlatformChange(e.target.value as Platform | "")}
          className={styles.select}
          data-testid="filter-platform"
        >
          <option value="">すべて</option>
          {PLATFORM_DEFINITIONS.map((def) => (
            <option key={def.id} value={def.id}>
              {def.label}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span className={styles.label}>ご当地タグ</span>
        <select
          value={localTag}
          onChange={(e) => onLocalTagChange(e.target.value as LocalTag | "")}
          className={styles.select}
          data-testid="filter-local-tag"
        >
          <option value="">すべて</option>
          {localTags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span className={styles.label}>自由タグ</span>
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
