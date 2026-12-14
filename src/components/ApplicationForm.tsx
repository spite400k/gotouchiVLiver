"use client";

import { useState, type FormEvent } from "react";
import { PREFECTURES } from "@/data/prefectures";
import { LOCAL_TAGS, PLATFORM_LABELS } from "@/types/vliver";
import type { Platform } from "@/types/vliver";
import styles from "./ApplicationForm.module.css";

type FieldErrors = Record<string, string>;

const PLATFORM_OPTIONS = Object.entries(PLATFORM_LABELS) as [Platform, string][];

export function ApplicationForm() {
  const [name, setName] = useState("");
  const [prefectureCode, setPrefectureCode] = useState("");
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [primaryUrl, setPrimaryUrl] = useState("");
  const [extraLinks, setExtraLinks] = useState("");
  const [tags, setTags] = useState("");
  const [localTags, setLocalTags] = useState<string[]>([]);
  const [introduction, setIntroduction] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function togglePlatform(platform: Platform) {
    setPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform],
    );
  }

  function toggleLocalTag(tag: string) {
    setLocalTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setSuccessMessage(null);

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          prefectureCode,
          platforms,
          primaryUrl,
          extraLinks,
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
      setName("");
      setPrefectureCode("");
      setPlatforms([]);
      setPrimaryUrl("");
      setExtraLinks("");
      setTags("");
      setLocalTags([]);
      setIntroduction("");
      setContactEmail("");
      setWebsite("");
    } catch {
      setErrors({ form: "通信エラーが発生しました。しばらくして再試行してください。" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate data-testid="apply-form">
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
        <legend className={styles.label}>プラットフォーム*</legend>
        <div className={styles.checks}>
          {PLATFORM_OPTIONS.map(([value, label]) => (
            <label key={value} className={styles.check}>
              <input
                type="checkbox"
                checked={platforms.includes(value)}
                onChange={() => togglePlatform(value)}
                data-testid={`apply-platform-${value}`}
              />
              {label}
            </label>
          ))}
        </div>
        {errors.platforms ? (
          <span className={styles.fieldError}>{errors.platforms}</span>
        ) : null}
      </fieldset>

      <label className={styles.field}>
        <span className={styles.label}>主な活動リンク（URL）*</span>
        <input
          className={styles.input}
          type="url"
          placeholder="https://"
          value={primaryUrl}
          onChange={(e) => setPrimaryUrl(e.target.value)}
          data-testid="apply-primary-url"
          required
        />
        {errors.primaryUrl ? (
          <span className={styles.fieldError}>{errors.primaryUrl}</span>
        ) : null}
      </label>

      <label className={styles.field}>
        <span className={styles.label}>追加リンク（任意・改行またはカンマ区切り）</span>
        <textarea
          className={styles.textarea}
          rows={3}
          value={extraLinks}
          onChange={(e) => setExtraLinks(e.target.value)}
          data-testid="apply-extra-links"
        />
        {errors.extraLinks ? (
          <span className={styles.fieldError}>{errors.extraLinks}</span>
        ) : null}
      </label>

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

      {/* ハニーポット: 視覚的に隠し、スクリーンリーダーからも除外 */}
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
        送信後は審査待ち（pending）となり、承認されたものだけが公開されます。
        活動地域は自己申告です。居住地など非公開の個人情報は記入しないでください。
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
