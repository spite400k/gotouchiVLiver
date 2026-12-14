"use client";

import { useMemo, useState } from "react";
import { VLIVER_SEED } from "@/data/vlivers";
import { getPrefectureName } from "@/data/prefectures";
import {
  collectTags,
  countByPrefecture,
  filterVLivers,
} from "@/lib/filter";
import type { Platform, PrefectureCode } from "@/types/vliver";
import { JapanMap } from "./JapanMap";
import { SearchFilters } from "./SearchFilters";
import { VLiverList } from "./VLiverList";
import styles from "./VLiverExplorer.module.css";

export function VLiverExplorer() {
  const [selectedCode, setSelectedCode] = useState<PrefectureCode | null>(null);
  const [hoveredCode, setHoveredCode] = useState<PrefectureCode | null>(null);
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState<Platform | "">("");
  const [tag, setTag] = useState("");

  const counts = useMemo(() => countByPrefecture(VLIVER_SEED), []);
  const tags = useMemo(() => collectTags(VLIVER_SEED), []);

  const filtered = useMemo(
    () =>
      filterVLivers(VLIVER_SEED, {
        prefectureCode: selectedCode,
        query,
        platform,
        tag,
      }),
    [selectedCode, query, platform, tag],
  );

  const title = selectedCode
    ? `${getPrefectureName(selectedCode)}の Vライバー`
    : "全国の Vライバー";

  return (
    <div className={styles.explorer}>
      <section className={styles.mapPane} aria-label="日本地図">
        <JapanMap
          selectedCode={selectedCode}
          hoveredCode={hoveredCode}
          counts={counts}
          onSelect={(code) =>
            setSelectedCode((prev) => (prev === code ? null : code))
          }
          onHover={setHoveredCode}
        />
        {selectedCode ? (
          <button
            type="button"
            className={styles.clear}
            onClick={() => setSelectedCode(null)}
            data-testid="clear-prefecture"
          >
            全国表示に戻す
          </button>
        ) : null}
      </section>

      <section className={styles.listPane} aria-label="Vライバー一覧">
        <header className={styles.listHeader}>
          <div>
            <h2 className={styles.listTitle}>{title}</h2>
            <p className={styles.count} data-testid="result-count">
              {filtered.length} 件
            </p>
          </div>
        </header>

        <SearchFilters
          query={query}
          platform={platform}
          tag={tag}
          tags={tags}
          onQueryChange={setQuery}
          onPlatformChange={setPlatform}
          onTagChange={setTag}
        />

        <VLiverList items={filtered} />
      </section>
    </div>
  );
}
