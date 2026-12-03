# CLAUDE.md

## Stack

- Next.js 16.5 (App Router, Turbopack) / React 19 / Tailwind CSS 4
- TypeScript 7 (native)
- Lint: oxlint / Format: oxfmt (ESLint・Prettier は使わない)
- Package manager: pnpm

## Commands

- `pnpm dev` / `pnpm build` / `pnpm start`
- `pnpm lint` (`pnpm lint:fix`)
- `pnpm format` / `pnpm format:check`
- `pnpm test` (Vitest。`__tests__/` に `lib/` と対応するパスで置く)

## フロントエンド構成

ルールは `.claude/.claude/rules/frontend.md` / `screen-implementation.md`。

- `app/**/page.tsx` と `_componets/` は部品を組み合わせるだけ。Tailwind クラスは書かない
- `components/ui` (プリミティブ, cva) / `components/common` (汎用) / `components/features/<domain>` (ドメイン固有)
- 判定・変換は `lib/`、バリデーションは `lib/validations/` (Zod)、文言は `lib/messages.ts`
- データ取得・投稿は `lib/api.ts` に集約 (現在はモック。Go Route Handler と接続予定)

## Next.js

- このバージョンは学習データと異なる破壊的変更を含む。コードを書く前に `node_modules/next/dist/docs/` の該当ガイドを読むこと。
- `experimental.goRoutes: true` を有効化済み。`route.go` による Go Route Handler を使える (Turbopack 必須)。詳細は `node_modules/next/dist/docs/app/api-reference/file-conventions/route-go.md`。
- `cacheComponents` と `partialPrefetching` を有効化済み。
