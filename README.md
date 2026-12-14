# 御当地Vライバー

日本地図から都道府県ごとの Vライバー / VTuber を探せる Web サイト。

## 起動方法

```bash
npm install
cp .env.example .env.local   # 必要に応じて管理者パスワードを設定
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

```bash
npm test          # Vitest
npm run build     # 本番ビルド
```

## 主な機能

- 日本地図から都道府県を選択して一覧表示
- 名前・自由タグ・ご当地タグ・配信媒体で絞り込み
- 媒体は YouTube / IRIAM / ツイキャス / ミクチャ / Pococha / 17LIVE / ニコ生 / TikTok LIVE / Twitch / SHOWROOM / その他を一元定義（色付きバッジ）
- 都道府県ページ（例: `/prefectures/hokkaido`）と SEO メタデータ
- 掲載申請（`/apply`）で媒体ごとに URL／ID 申告 → `pending` 保存 → 承認後のみ公開
- 管理者画面（`/admin`）で承認／却下／非公開／削除
- 公開データはキュレーション済み＋承認済み申請（サンプルは明示）

## 管理者画面の設定

1. `.env.example` を参考に `.env.local` を作成する（**実パスワードをリポジトリにコミットしない**）
2. 必須: `ADMIN_PASSWORD=（任意の強いパスワード）`
3. 任意: `ADMIN_SESSION_SECRET=（セッション署名用の長いランダム文字列）`
4. `npm run dev` を再起動し、[http://localhost:3000/admin/login](http://localhost:3000/admin/login) からログイン

未認証では `/admin/applications` および `/api/admin/*`（login 以外）は拒否されます。セッションは httpOnly Cookie です。

## 技術スタック

- Next.js 15（App Router）+ TypeScript
- Vitest + Testing Library
- CSS Modules（日本語 UI・レスポンシブ）

## ディレクトリ構成

```
src/
  app/                 # ページ・API（公開申請 / 管理）
  components/          # 地図・一覧・申請・管理 UI
  data/                # 都道府県・媒体定義・公開シード
  lib/                 # 絞り込み・申請ストア・管理者認証
  types/               # 型
data/applications/     # 申請 JSON（実行時生成・gitignore）
```

## データ方針

- **curated**: 公式に確認できるチャンネル名・リンク・活動地域のみ
- **submitted**: 申請フォーム経由。承認（`published`）されるまで非公開
- **sample**: UI デモ用。一覧で「サンプル」と明示
- 連絡先メール等の個人情報は公開カタログに出さない
- 削除依頼があれば管理画面から非公開／削除

## 申請の永続化

現状は `FileApplicationStore`（`data/applications/applications.json`）。
`ApplicationStore` インターフェース経由のため、将来 DB / GitHub Issue 等へ差し替え可能です。
承認・却下・非公開は管理画面または `updateStatus` / `remove` で行います。
