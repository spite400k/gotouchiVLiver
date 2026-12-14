"use client";

import { getPrefectureName } from "@/data/prefectures";
import type { VLiver } from "@/types/vliver";
import { PLATFORM_LABELS } from "@/types/vliver";
import styles from "./VLiverList.module.css";

type VLiverListProps = {
  items: VLiver[];
  emptyMessage?: string;
};

export function VLiverList({
  items,
  emptyMessage = "該当する Vライバーはいません",
}: VLiverListProps) {
  if (items.length === 0) {
    return (
      <p className={styles.empty} data-testid="vliver-empty">
        {emptyMessage}
      </p>
    );
  }

  return (
    <ul className={styles.list} data-testid="vliver-list">
      {items.map((v) => (
        <li key={v.id} className={styles.item} data-testid={`vliver-${v.id}`}>
          <div className={styles.head}>
            <h3 className={styles.name}>{v.name}</h3>
            <span className={styles.pref}>{getPrefectureName(v.prefectureCode)}</span>
          </div>
          {v.description ? (
            <p className={styles.desc}>{v.description}</p>
          ) : null}
          <div className={styles.meta}>
            <div className={styles.platforms}>
              {v.platforms.map((p) => (
                <span key={p} className={styles.platform}>
                  {PLATFORM_LABELS[p]}
                </span>
              ))}
            </div>
            <div className={styles.tags}>
              {v.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  #{tag}
                </span>
              ))}
            </div>
          </div>
          <div className={styles.links}>
            {v.links.map((link) => (
              <a
                key={`${v.id}-${link.url}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {link.label}
              </a>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
