# 御当地Vライバー

日本地図から都道府県ごとの Vライバー / VTuber を探せる Web サイト。

## 起動方法

```bash
npm install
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
- 公開データはキュレーション済み＋承認済み申請（サンプルは明示）

## 技術スタック

- Next.js 15（App Router）+ TypeScript
- Vitest + Testing Library
- CSS Modules（日本語 UI・レスポンシブ）

## ディレクトリ構成

```
src/
  app/                 # ページ・API（/api/applications）
  components/          # 地図・一覧・申請フォーム
  data/                # 都道府県・地図パス・公開シード
  lib/                 # 絞り込み・申請ストア抽象
  types/               # 型
data/applications/     # 申請 JSON（実行時生成・gitignore）
```

## データ方針

- **curated**: 公式に確認できるチャンネル名・リンク・活動地域のみ
- **submitted**: 申請フォーム経由。承認（`published`）されるまで非公開
- **sample**: UI デモ用。一覧で「サンプル」と明示
- 居住地の推測や非公開の個人情報は載せない
- 削除依頼があれば対応する前提（本サイト固有の個別同意は未取得のエントリあり）

## 申請の永続化

現状は `FileApplicationStore`（`data/applications/applications.json`）。
`ApplicationStore` インターフェース経由のため、将来 DB / GitHub Issue 等へ差し替え可能です。
承認はストアの `updateStatus(id, "published")` で行います（管理 UI は今後）。
