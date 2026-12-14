"use client";

import { useMemo, useState, type FormEvent } from "react";
import { PREFECTURES } from "@/data/prefectures";
import {
  PLATFORM_DEFINITIONS,
  type Platform,
  type PlatformPresence,
} from "@/data/platforms";
import { LOCAL_TAGS } from "@/types/vliver";
import styles from "./ApplicationForm.module.css";

type FieldErrors = Record<string, string>;

type PresenceDraft = {
  platform: Platform;
  url: string;
  handleOrNote: string;
};

export function ApplicationForm() {
  const [name, setName] = useState("");
  const [prefectureCode, setPrefectureCode] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([]);
  const [presenceDrafts, setPresenceDrafts] = useState<
    Partial<Record<Platform, { url: string; handleOrNote: string }>>
  >({});
  const [tags, setTags] = useState("");
  const [localTags, setLocalTags] = useState<string[]>([]);
  const [introduction, setIntroduction] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const activePresences: PresenceDraft[] = useMemo(
    () =>
      selectedPlatforms.map((platform) => ({
        platform,
        url: presenceDrafts[platform]?.url ?? "",
        handleOrNote: presenceDrafts[platform]?.handleOrNote ?? "",
      })),
    [selectedPlatforms, presenceDrafts],
  );

  function togglePlatform(platform: Platform) {
    setSelectedPlatforms((prev) => {
      if (prev.includes(platform)) {
        setPresenceDrafts((drafts) => {
          const next = { ...drafts };
          delete next[platform];
          return next;
        });
        return prev.filter((p) => p !== platform);
      }
      setPresenceDrafts((drafts) => ({
        ...drafts,
        [platform]: drafts[platform] ?? { url: "", handleOrNote: "" },
      }));
      return [...prev, platform];
    });
  }

  function updatePresence(
    platform: Platform,
    patch: Partial<{ url: string; handleOrNote: string }>,
  ) {
    setPresenceDrafts((prev) => ({
      ...prev,
      [platform]: {
        url: prev[platform]?.url ?? "",
        handleOrNote: prev[platform]?.handleOrNote ?? "",
        ...patch,
      },
    }));
  }

  function toggleLocalTag(tag: string) {
    setLocalTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  }

  function resetForm() {
    setName("");
    setPrefectureCode("");
    setSelectedPlatforms([]);
    setPresenceDrafts({});
    setTags("");
    setLocalTags([]);
    setIntroduction("");
    setContactEmail("");
    setWebsite("");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setSuccessMessage(null);

    const presences: PlatformPresence[] = activePresences.map((p) => ({
      platform: p.platform,
      url: p.url.trim() || undefined,
      handleOrNote: p.handleOrNote.trim() || undefined,
    }));

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          prefectureCode,
          presences,
          tags,
          localTags,
          introduction,
          contactEmail,
          website,
        }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        message?: string;
        errors?: { field: string; message: string }[];
      };

      if (!res.ok || !json.ok) {
        const next: FieldErrors = {};
        for (const err of json.errors ?? []) {
          next[err.field] = err.message;
        }
        if (Object.keys(next).length === 0) {
          next.form = "送信に失敗しました。入力内容を確認してください。";
        }
        setErrors(next);
        return;
      }

      setSuccessMessage(
        json.message ?? "申請を受け付けました。審査後に公開されます。",
      );
      resetForm();
    } catch {
      setErrors({
        form: "通信エラーが発生しました。しばらくして再試行してください。",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={onSubmit}
      noValidate
      data-testid="apply-form"
    >
      {successMessage ? (
        <p className={styles.success} role="status" data-testid="apply-success">
          {successMessage}
        </p>
      ) : null}
      {errors.form ? (
        <p className={styles.error} role="alert">
          {errors.form}
        </p>
      ) : null}

      <label className={styles.field}>
        <span className={styles.label}>名前（活動名）*</span>
        <input
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          data-testid="apply-name"
          required
        />
        {errors.name ? <span className={styles.fieldError}>{errors.name}</span> : null}
      </label>

      <label className={styles.field}>
        <span className={styles.label}>活動地域（都道府県）*</span>
        <select
          className={styles.select}
          value={prefectureCode}
          onChange={(e) => setPrefectureCode(e.target.value)}
          data-testid="apply-prefecture"
          required
        >
          <option value="">選択してください</option>
          {PREFECTURES.map((p) => (
            <option key={p.code} value={p.code}>
              {p.name}
            </option>
          ))}
        </select>
        {errors.prefectureCode ? (
          <span className={styles.fieldError}>{errors.prefectureCode}</span>
        ) : null}
      </label>

      <fieldset className={styles.fieldset}>
        <legend className={styles.label}>
          配信媒体*（複数可・YouTube 以外も歓迎）
        </legend>
        <div className={styles.checks}>
          {PLATFORM_DEFINITIONS.map((def) => (
            <label key={def.id} className={styles.check}>
              <input
                type="checkbox"
                checked={selectedPlatforms.includes(def.id)}
                onChange={() => togglePlatform(def.id)}
                data-testid={`apply-platform-${def.id}`}
              />
              {def.label}
            </label>
          ))}
        </div>
        {errors.presences ? (
          <span className={styles.fieldError}>{errors.presences}</span>
        ) : null}
        {errors.platforms ? (
          <span className={styles.fieldError}>{errors.platforms}</span>
        ) : null}
      </fieldset>

      {activePresences.map((presence) => {
        const def = PLATFORM_DEFINITIONS.find((d) => d.id === presence.platform)!;
        const fieldKey = `presence.${presence.platform}`;
        return (
          <fieldset
            key={presence.platform}
            className={styles.presenceCard}
            data-testid={`apply-presence-${presence.platform}`}
          >
            <legend className={styles.presenceTitle}>{def.label}</legend>
            <p className={styles.help}>{def.helpText}</p>
            <label className={styles.field}>
              <span className={styles.label}>公開 URL</span>
              <input
                className={styles.input}
                type="url"
                placeholder={def.placeholder}
                value={presence.url}
                onChange={(e) =>
                  updatePresence(presence.platform, { url: e.target.value })
                }
                data-testid={`apply-url-${presence.platform}`}
              />
            </label>
            {def.allowHandleWithoutUrl ? (
              <label className={styles.field}>
                <span className={styles.label}>
                  ID／プロフィール申告（URL が無い・特殊な場合）
                </span>
                <input
                  className={styles.input}
                  value={presence.handleOrNote}
                  onChange={(e) =>
                    updatePresence(presence.platform, {
                      handleOrNote: e.target.value,
                    })
                  }
                  placeholder="例: アプリ内ID、ルーム名など"
                  data-testid={`apply-note-${presence.platform}`}
                />
              </label>
            ) : null}
            {errors[fieldKey] ? (
              <span className={styles.fieldError}>{errors[fieldKey]}</span>
            ) : null}
          </fieldset>
        );
      })}

      <fieldset className={styles.fieldset}>
        <legend className={styles.label}>ご当地タグ（任意）</legend>
        <div className={styles.checks}>
          {LOCAL_TAGS.map((tag) => (
            <label key={tag} className={styles.check}>
              <input
                type="checkbox"
                checked={localTags.includes(tag)}
                onChange={() => toggleLocalTag(tag)}
              />
              {tag}
            </label>
          ))}
        </div>
        {errors.localTags ? (
          <span className={styles.fieldError}>{errors.localTags}</span>
        ) : null}
      </fieldset>

      <label className={styles.field}>
        <span className={styles.label}>自由タグ（任意・カンマ区切り）</span>
        <input
          className={styles.input}
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="例: 歌, ゲーム"
          data-testid="apply-tags"
        />
        {errors.tags ? <span className={styles.fieldError}>{errors.tags}</span> : null}
      </label>

      <label className={styles.field}>
        <span className={styles.label}>自己紹介*</span>
        <textarea
          className={styles.textarea}
          rows={5}
          value={introduction}
          onChange={(e) => setIntroduction(e.target.value)}
          data-testid="apply-introduction"
          required
        />
        {errors.introduction ? (
          <span className={styles.fieldError}>{errors.introduction}</span>
        ) : null}
      </label>

      <label className={styles.field}>
        <span className={styles.label}>連絡先メール（任意・公開しません）</span>
        <input
          className={styles.input}
          type="email"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
          data-testid="apply-contact"
        />
        {errors.contactEmail ? (
          <span className={styles.fieldError}>{errors.contactEmail}</span>
        ) : null}
      </label>

      <div className={styles.honeypot} aria-hidden="true">
        <label>
          ウェブサイト
          <input
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            data-testid="apply-honeypot"
          />
        </label>
      </div>

      <p className={styles.note}>
        YouTube 以外（IRIAM・ツイキャス・ミクチャ等）も同列に掲載します。送信後は審査待ちとなり、承認されたものだけが公開されます。
        居住地など非公開の個人情報は記入しないでください。
      </p>

      <button
        type="submit"
        className={styles.submit}
        disabled={submitting}
        data-testid="apply-submit"
      >
        {submitting ? "送信中…" : "申請する"}
      </button>
    </form>
  );
}
