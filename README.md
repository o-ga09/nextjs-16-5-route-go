# nextjs-16-5-route-go

Next.js 16.5 の実験的機能 **Go Route Handler (`route.go`)** を使ったサンプルアプリケーションです。
Cloudflare R2 に画像・動画を保存する、**1年のRecap共有サイト**を題材にしています。

> **Status:** 初期セットアップ段階です。以下の「概要」「アーキテクチャ」は実装予定の設計で、まだ実装されていません。

## 概要

年末が近づくと、各アプリ (音楽、フィットネス、読書、ゲームなど) が「今年のRecap」を生成してくれます。
このサイトは、それらのスクリーンショットや動画を1か所に投稿して共有するためのものです。

- Recap の画像・動画を投稿する
- 投稿を一覧・閲覧する
- 投稿を URL で共有する

## 技術スタック

| 領域           | 技術                                                   |
| -------------- | ------------------------------------------------------ |
| フレームワーク | Next.js 16.5 (App Router, Turbopack) / React 19        |
| API            | Go Route Handler (`route.go`, `experimental.goRoutes`) |
| ストレージ     | Cloudflare R2                                          |
| スタイル       | Tailwind CSS 4                                         |
| 言語           | TypeScript 7 / Go                                      |
| Lint / Format  | oxlint / oxfmt                                         |
| パッケージ管理 | pnpm                                                   |

## アーキテクチャ (予定)

```text
Browser ──(1) アップロード用URLを要求──▶ route.go (Go)  ──▶ R2 署名付きURLを発行
   │
   └──(2) 署名付きURLへ直接アップロード ─────────────────────▶ Cloudflare R2
```

- メディアのアップロード、署名付き URL の発行、投稿の取得といった API を `app/api/**/route.go` に Go で実装します。
- 画像・動画は R2 へブラウザから直接アップロードし、Go 側でファイル本体を中継しません。
- 画面 (一覧・詳細・投稿フォーム) は Next.js の React コンポーネントで実装します。

Go Route Handler の詳細は Next.js 同梱ドキュメント `node_modules/next/dist/docs/app/api-reference/file-conventions/route-go.md` を参照してください。

> **Note:** Go Route Handler は実験的機能で、`experimental.goRoutes` と Turbopack が必要です。`next.config.ts` で有効化済みです。

## セットアップ

### 前提

- Node.js
- pnpm
- Go
- Cloudflare R2 のバケットと API トークン

### 手順

```bash
pnpm install
pnpm dev
```

[http://localhost:3000](http://localhost:3000) を開いて確認します。

### 環境変数 (予定)

R2 を利用する実装時に追加します。想定している項目は次のとおりです。

| 変数名                 | 説明                             |
| ---------------------- | -------------------------------- |
| `R2_ACCOUNT_ID`        | Cloudflare アカウント ID         |
| `R2_ACCESS_KEY_ID`     | R2 API トークンのアクセスキー ID |
| `R2_SECRET_ACCESS_KEY` | R2 API トークンのシークレット    |
| `R2_BUCKET`            | バケット名                       |

## コマンド

| コマンド      | 内容                                               |
| ------------- | -------------------------------------------------- |
| `pnpm dev`    | 開発サーバー起動                                   |
| `pnpm build`  | ビルド                                             |
| `pnpm start`  | 本番サーバー起動                                   |
| `pnpm lint`   | oxlint による静的解析 (`pnpm lint:fix` で自動修正) |
| `pnpm format` | oxfmt による整形 (`pnpm format:check` で確認のみ)  |
