/** ユーザーに見せる文言のうち、繰り返し使うもの・制約に関わるものを集約する */

export const SITE = {
  name: "RecapShare",
  title: "RecapShare: 1年のRecapを、みんなとシェア",
  description: "各アプリが作ってくれた1年のRecapの画像・動画を投稿して、みんなと共有しよう。",
  year: 2026,
  closing: "あなたの1年を、みんなと。",
} as const;

export const ACTIONS = {
  post: "Recap を投稿する",
  postShort: "投稿する",
  backToList: "一覧に戻る",
} as const;

export const MESSAGES = {
  media: {
    required: "画像または動画を1件以上選んでください。",
    unsupported: (name: string) => `${name} は画像・動画ではないため追加できません。`,
    tooLarge: (name: string, kind: "画像" | "動画", limitMB: number) =>
      `${name} は大きすぎます (${kind}は ${limitMB}MB まで)。`,
    tooMany: (max: number) => `追加できるのは ${max} 件までです。`,
  },
  form: {
    titleRequired: "タイトルを入力してください。",
    titleTooLong: (max: number) => `タイトルは ${max} 文字以内で入力してください。`,
    appNameRequired: "アプリ名を入力してください。",
    appNameTooLong: (max: number) => `アプリ名は ${max} 文字以内で入力してください。`,
    descriptionTooLong: (max: number) => `コメントは ${max} 文字以内で入力してください。`,
    submitFailed: "投稿に失敗しました。時間をおいてもう一度お試しください。",
  },
  empty: {
    feed: "このカテゴリの Recap はまだありません。最初の1件を投稿しませんか？",
  },
  notFound: {
    title: "ページが見つかりません",
    description: "削除されたか、URL が間違っているかもしれません。",
  },
  error: {
    title: "問題が発生しました",
    description: "時間をおいてもう一度お試しください。",
    retry: "もう一度試す",
  },
} as const;
