# RecapShare API 仕様

機械可読な仕様は [`openapi.yaml`](./openapi.yaml) (OpenAPI 3.1)。この文書はその概要です。

## 位置づけ

- 現状の `main` で実装済みの API は `GET /api` (疎通確認, `app/api/route.go`) のみ。
- 画面は `lib/api.ts` の `listRecaps` / `getRecap` / `createRecap` を呼んでおり、中身は `lib/mock-data.ts` のモック。
  本仕様はこの 3 関数を Go Route Handler (`app/api/**/route.go`) に置き換えるための**契約**で、`lib/types.ts`、`lib/validations/*`、`lib/categories.ts` から導出している。
- 認証・いいね・削除は画面側に存在しないため対象外。

## エンドポイント一覧

| メソッド | パス               | 概要                         | 対応する `lib/api.ts` | 状態   |
| -------- | ------------------ | ---------------------------- | --------------------- | ------ |
| GET      | `/api`             | 疎通確認 (text/plain)        | -                     | 実装済 |
| GET      | `/api/recaps`      | Recap 一覧 (`?category=` 可) | `listRecaps`          | 予定   |
| POST     | `/api/recaps`      | Recap 投稿                   | `createRecap`         | 予定   |
| GET      | `/api/recaps/{id}` | Recap 詳細                   | `getRecap`            | 予定   |
| POST     | `/api/uploads`     | R2 署名付きアップロード URL  | `createRecap` 内      | 予定   |

ファイル配置の想定: `app/api/recaps/route.go` (GET/POST)、`app/api/recaps/[id]/route.go` (GET、`r.PathValue("id")`)、`app/api/uploads/route.go` (POST)。

## 投稿フロー

```text
1. POST /api/uploads   files[{name, contentType, size}] → uploads[{key, uploadUrl, headers}]
2. PUT  <uploadUrl>    ファイル本体を R2 へ直接アップロード (Go は中継しない)
3. POST /api/recaps    フォーム値 + media[{key, kind, alt}] → 201 {id}
```

## データモデル

### Recap (レスポンス)

| フィールド    | 型              | 説明                                 |
| ------------- | --------------- | ------------------------------------ |
| `id`          | string          |                                      |
| `title`       | string          | 1〜60 文字                           |
| `appName`     | string          | Recap を生成したアプリ名。1〜40 文字 |
| `category`    | CategoryId      | 下表                                 |
| `year`        | integer         |                                      |
| `description` | string          | 0〜300 文字                          |
| `author`      | `{name, emoji}` |                                      |
| `media`       | Media[]         | 1〜6 件                              |
| `likes`       | integer         | 読み取り専用                         |
| `createdAt`   | string (date)   | `YYYY-MM-DD`                         |

### Media

`{ id, kind: "image" | "video", src?, poster?, alt }`。`src` は R2 の公開 URL、`poster` は動画のサムネイル。
モックの `placeholder` は契約に含めない。

### CategoryId

| id        | 表示名       |
| --------- | ------------ |
| `music`   | 音楽         |
| `fitness` | フィットネス |
| `reading` | 読書         |
| `game`    | ゲーム       |
| `travel`  | 旅行         |
| `other`   | その他       |

## 入力制約 (サーバーでも再検証する)

| 対象           | 制約                             | 出典                    |
| -------------- | -------------------------------- | ----------------------- |
| `title`        | trim 後 1〜60 文字               | `recapFormSchema`       |
| `appName`      | trim 後 1〜40 文字               | `recapFormSchema`       |
| `category`     | `CategoryId` のいずれか          | `recapFormSchema`       |
| `description`  | 最大 300 文字 (空可)             | `recapFormSchema`       |
| メディア件数   | 1〜6 件                          | `MEDIA_LIMITS.maxFiles` |
| メディア形式   | `image/*` または `video/*`       | `validateMediaFile`     |
| メディアサイズ | 画像 10MB 以下 / 動画 200MB 以下 | `MEDIA_LIMITS`          |

## エラー

全エラーは同一形式。`message` は `lib/messages.ts` の文言を使う。

```json
{
  "code": "validation_error",
  "message": "入力内容を確認してください。",
  "details": [{ "field": "title", "message": "タイトルを入力してください。" }]
}
```

| HTTP | `code`             | 発生条件                       |
| ---- | ------------------ | ------------------------------ |
| 400  | `validation_error` | 入力制約違反、不正な JSON      |
| 404  | `not_found`        | 存在しない Recap id            |
| 500  | `internal_error`   | 想定外のエラー (R2 署名失敗等) |

## 未決事項

- **投稿者 (`author`)**: 投稿フォーム (`NewRecapInput`) に投稿者入力がなく認証も無い。固定の匿名値にするか、入力欄を足すか要決定。
- **永続化**: Recap メタデータの保存先 (R2 上の JSON / 別 DB) が未決。README には R2 のみ記載。
- **一覧のページング・並び順**: モックは全件返却。件数が増える場合は `cursor` / `limit` の追加が必要。
- **`createdAt` の型**: モックは日付のみ。時刻が必要なら `date-time` へ変更。
- **環境変数**: `R2_ACCOUNT_ID` / `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY` / `R2_BUCKET` (README 記載の予定値)。メディア公開 URL のベース URL は未定義。
- Go Route Handler は実験的機能。`next start` では全 Go ルートが 1 プロセスで動作し、パッケージ初期化が共有される。
