"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { getPrefectureName, getPrefecturePath } from "@/data/prefectures";
import {
  collectLocalTags,
  collectTags,
  countByPrefecture,
  filterVLivers,
} from "@/lib/filter";
import type { LocalTag, Platform, PrefectureCode, VLiver } from "@/types/vliver";
import { JapanMap } from "./JapanMap";
import { SearchFilters } from "./SearchFilters";
import { VLiverList } from "./VLiverList";
import styles from "./VLiverExplorer.module.css";

type VLiverExplorerProps = {
  catalog: VLiver[];
  initialPrefectureCode?: PrefectureCode | null;
};

export function VLiverExplorer({
  catalog,
  initialPrefectureCode = null,
}: VLiverExplorerProps) {
  const pathname = usePathname();
  const [selectedCode, setSelectedCode] = useState<PrefectureCode | null>(
    initialPrefectureCode,
  );
  const [hoveredCode, setHoveredCode] = useState<PrefectureCode | null>(null);
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState<Platform | "">("");
  const [tag, setTag] = useState("");
  const [localTag, setLocalTag] = useState<LocalTag | "">("");

  const counts = useMemo(() => countByPrefecture(catalog), [catalog]);

  const filtered = useMemo(
    () =>
      filterVLivers(catalog, {
        prefectureCode: selectedCode,
        query,
        platform,
        tag,
        localTag,
      }),
    [catalog, selectedCode, query, platform, tag, localTag],
  );

  const filterBase = useMemo(
    () =>
      selectedCode
        ? filterVLivers(catalog, { prefectureCode: selectedCode })
        : catalog,
    [catalog, selectedCode],
  );
  const tags = useMemo(() => collectTags(filterBase), [filterBase]);
  const localTags = useMemo(() => collectLocalTags(filterBase), [filterBase]);

  const title = selectedCode
    ? `${getPrefectureName(selectedCode)}の Vライバー`
    : "全国の Vライバー";

  const prefecturePagePath = selectedCode
    ? getPrefecturePath(selectedCode)
    : null;
  const showPrefecturePageLink =
    Boolean(prefecturePagePath) && pathname !== prefecturePagePath;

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
        <div className={styles.mapActions}>
          {selectedCode ? (
            <>
              {showPrefecturePageLink ? (
                <Link
                  href={prefecturePagePath!}
                  className={styles.prefLink}
                  data-testid="pref-page-link"
                >
                  {getPrefectureName(selectedCode)}のページへ
                </Link>
              ) : null}
              <button
                type="button"
                className={styles.clear}
                onClick={() => setSelectedCode(null)}
                data-testid="clear-prefecture"
              >
                全国表示に戻す
              </button>
            </>
          ) : null}
        </div>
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
          localTag={localTag}
          tags={tags}
          localTags={localTags}
          onQueryChange={setQuery}
          onPlatformChange={setPlatform}
          onTagChange={setTag}
          onLocalTagChange={setLocalTag}
        />

        <VLiverList items={filtered} />
      </section>
    </div>
  );
}
