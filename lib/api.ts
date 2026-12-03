/**
 * データ取得・投稿の入口。
 *
 * TODO: Go Route Handler (`app/api/**\/route.go`) と接続する。
 * 現在はモックデータを返すだけで、画面側はこのファイルの関数だけを呼ぶ。
 * 接続時はこのファイルの実装だけを差し替える。
 */
import { MOCK_RECAPS } from "./mock-data";
import type { NewRecapInput, Recap } from "./types";

export async function listRecaps(): Promise<Recap[]> {
  return MOCK_RECAPS;
}

export async function getRecap(id: string): Promise<Recap | undefined> {
  return MOCK_RECAPS.find((r) => r.id === id);
}

export async function createRecap(_input: NewRecapInput): Promise<{ id: string }> {
  // TODO: 署名付き URL の取得 → R2 へアップロード → 投稿の登録
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { id: MOCK_RECAPS[0].id };
}
