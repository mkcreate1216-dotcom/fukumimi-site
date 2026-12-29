# fukumimi.app

> 暮らしに馴染む、小さな道具を。  
> 個人開発ポートフォリオ（Works）＆開発・実験ノート（Journal）。

## 技術構成

- **Framework**: Astro 5（完全静的出力 + Content Layer）
- **Hosting**: Cloudflare Workers Static Assets（`fukumimi.app` Custom Domain）
- **Theme**: `PAPER`（デフォルト・紙色×墨黒×バーミリオン）⇄ `NOIR`（純モノクローム）

## アプリを追加する方法

[`src/data/apps.ts`](./src/data/apps.ts) の `APPS` 配列に 1 オブジェクト追加するだけで、3Dカルーセルの360°リング配置・切替タブ・詳細表示が自動更新されます。

- `image: '/images/apps/xxx.webp'` を指定するとスクリーンショットを表示
- 未指定の場合は内蔵のミニマル SVG アートワークを表示

## 記事を追加する方法（ハイブリッド Journal）

`src/content/journal/<slug>.md` を追加します。

- **サイト内記事**: `source: "site"`
- **note 全文ミラー記事**: `source: "note"` + `noteUrl: "https://note.com/..."`（`<link rel="canonical">` と案内バナーを自動出力）
- **note 外部リンク専用記事**: `source: "note"` + `externalUrl: "https://note.com/..."`（一覧から直接 note へ遷移）

## コマンド

```bash
npm install
npm run dev       # ローカル開発
npm run check     # Astro 型チェック
npm run build     # 静的ビルド (./dist)
npm run deploy    # ビルド＆Cloudflare Workers デプロイ
```
