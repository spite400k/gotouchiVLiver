# 御当地Vライバー

日本地図から都道府県ごとの Vライバー / VTuber を探せる Web サイト（初期版）。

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

## 技術スタック

- Next.js 15（App Router）+ TypeScript
- Vitest + Testing Library
- CSS Modules（日本語 UI・レスポンシブ）

## ディレクトリ構成

```
src/
  app/                 # ページ・グローバルスタイル
  components/          # 地図・一覧・検索 UI
  data/                # 都道府県・地図パス・シードデータ
  lib/                 # 絞り込みロジック
  types/               # VLiver などの型
```

## データについて

- `src/data/vlivers.ts` に架空のサンプルのみを格納（実在人物の個人情報は含みません）
- `status: "published" | "pending" | "draft"` で将来の申請フローを見据えた構造です
