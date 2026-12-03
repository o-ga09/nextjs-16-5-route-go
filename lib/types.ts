export type MediaKind = "image" | "video";

export const CATEGORY_IDS = ["music", "fitness", "reading", "game", "travel", "other"] as const;

export type CategoryId = (typeof CATEGORY_IDS)[number];

export type Tone = "lime" | "pink" | "teal" | "lavender" | "blue" | "orange";

export type RecapMedia = {
  id: string;
  kind: MediaKind;
  /** R2 などの公開 URL。未接続の間は undefined でプレースホルダー表示になる */
  src?: string;
  /** 動画のサムネイル */
  poster?: string;
  alt: string;
  /** src が無いときのプレースホルダー表現 */
  placeholder: { tone: Tone; emoji: string };
};

export type Recap = {
  id: string;
  title: string;
  /** Recap を生成したアプリ名 (例: Spotify) */
  appName: string;
  category: CategoryId;
  year: number;
  description: string;
  author: { name: string; emoji: string };
  media: RecapMedia[];
  likes: number;
  createdAt: string;
};

/** 投稿フォームの入力値 */
export type NewRecapInput = {
  title: string;
  appName: string;
  category: CategoryId;
  description: string;
  files: File[];
};
