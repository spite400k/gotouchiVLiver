import {
  getPlatformDefinition,
  type Platform,
  type PlatformPresence,
} from "@/data/platforms";
import styles from "./PlatformBadge.module.css";

type PlatformBadgeProps = {
  platform: Platform;
  presence?: PlatformPresence;
};

export function PlatformBadge({ platform, presence }: PlatformBadgeProps) {
  const def = getPlatformDefinition(platform);
  const titleParts = [def.label];
  if (presence?.url) titleParts.push(presence.url);
  if (presence?.handleOrNote) titleParts.push(presence.handleOrNote);

  const content = (
    <span
      className={styles.badge}
      style={{ background: def.color, color: def.textColor }}
      title={titleParts.join(" — ")}
      data-testid={`platform-badge-${platform}`}
    >
      {def.label}
    </span>
  );

  if (presence?.url) {
    return (
      <a
        href={presence.url}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.linkWrap}
      >
        {content}
      </a>
    );
  }

  return content;
}
