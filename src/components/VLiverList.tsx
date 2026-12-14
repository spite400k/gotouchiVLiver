"use client";

import { getPrefectureName, getPrefecturePath } from "@/data/prefectures";
import type { VLiver } from "@/types/vliver";
import Link from "next/link";
import { PlatformBadge } from "./PlatformBadge";
import styles from "./VLiverList.module.css";

type VLiverListProps = {
  items: VLiver[];
  emptyMessage?: string;
  showPrefectureLink?: boolean;
};

export function VLiverList({
  items,
  emptyMessage = "該当する Vライバーはいません",
  showPrefectureLink = true,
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
      {items.map((v) => {
        const presenceByPlatform = new Map(
          (v.presences ?? []).map((p) => [p.platform, p]),
        );
        const platforms =
          v.presences?.length > 0
            ? v.presences.map((p) => p.platform)
            : v.platforms;

        return (
          <li key={v.id} className={styles.item} data-testid={`vliver-${v.id}`}>
            <div className={styles.head}>
              <h3 className={styles.name}>
                {v.name}
                {v.origin === "sample" ? (
                  <span className={styles.sampleBadge}>サンプル</span>
                ) : null}
              </h3>
              {showPrefectureLink ? (
                <Link
                  href={getPrefecturePath(v.prefectureCode)}
                  className={styles.pref}
                >
                  {getPrefectureName(v.prefectureCode)}
                </Link>
              ) : (
                <span className={styles.pref}>
                  {getPrefectureName(v.prefectureCode)}
                </span>
              )}
            </div>
            {v.description ? <p className={styles.desc}>{v.description}</p> : null}
            <div className={styles.meta}>
              <div className={styles.platforms}>
                {platforms.map((platform) => (
                  <PlatformBadge
                    key={platform}
                    platform={platform}
                    presence={presenceByPlatform.get(platform)}
                  />
                ))}
              </div>
              <div className={styles.tags}>
                {(v.localTags ?? []).map((tag) => (
                  <span key={`local-${tag}`} className={styles.localTag}>
                    {tag}
                  </span>
                ))}
                {v.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
            <div className={styles.links}>
              {(v.presences ?? [])
                .filter((p) => !p.url && p.handleOrNote)
                .map((p) => (
                  <span key={`note-${p.platform}`} className={styles.note}>
                    {p.platform}: {p.handleOrNote}
                  </span>
                ))}
              {v.links
                .filter(
                  (link) =>
                    !(v.presences ?? []).some((p) => p.url === link.url),
                )
                .map((link) => (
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
        );
      })}
    </ul>
  );
}
