"use client";

import { JAPAN_MAP_PATHS, JAPAN_MAP_VIEWBOX } from "@/data/japan-map-paths";
import { PREFECTURES } from "@/data/prefectures";
import type { PrefectureCode } from "@/types/vliver";
import styles from "./JapanMap.module.css";

type JapanMapProps = {
  selectedCode: PrefectureCode | null;
  hoveredCode: PrefectureCode | null;
  counts: Record<string, number>;
  onSelect: (code: PrefectureCode) => void;
  onHover: (code: PrefectureCode | null) => void;
};

export function JapanMap({
  selectedCode,
  hoveredCode,
  counts,
  onSelect,
  onHover,
}: JapanMapProps) {
  const activeCode = hoveredCode ?? selectedCode;

  return (
    <div className={styles.wrap}>
      <svg
        className={styles.svg}
        viewBox={JAPAN_MAP_VIEWBOX}
        role="img"
        aria-label="日本地図。都道府県をクリックして選択できます"
      >
        <title>日本地図</title>
        {(Object.keys(JAPAN_MAP_PATHS) as PrefectureCode[]).map((code) => {
          const pref = PREFECTURES.find((p) => p.code === code);
          const count = counts[code] ?? 0;
          const isSelected = selectedCode === code;
          const isHovered = hoveredCode === code;
          const hasVLivers = count > 0;

          return (
            <path
              key={code}
              d={JAPAN_MAP_PATHS[code]}
              className={[
                styles.pref,
                hasVLivers ? styles.hasData : styles.empty,
                isSelected ? styles.selected : "",
                isHovered ? styles.hovered : "",
              ]
                .filter(Boolean)
                .join(" ")}
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              aria-label={`${pref?.name ?? code}${count > 0 ? `（${count}人）` : ""}`}
              data-testid={`pref-${code}`}
              onMouseEnter={() => onHover(code)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(code)}
              onBlur={() => onHover(null)}
              onClick={() => onSelect(code)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(code);
                }
              }}
            />
          );
        })}
      </svg>
      <p className={styles.hint} aria-live="polite">
        {activeCode
          ? `${PREFECTURES.find((p) => p.code === activeCode)?.name ?? ""}（${counts[activeCode] ?? 0}人）`
          : "都道府県にホバー／クリックしてください"}
      </p>
    </div>
  );
}
