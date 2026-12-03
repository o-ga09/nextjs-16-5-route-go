import { describe, expect, it } from "vitest";
import { filterByCategory, formatRecapMeta, mediaKindOf, pickRelated } from "@/lib/recap";
import type { Recap } from "@/lib/types";

function recap(id: string, category: Recap["category"]): Recap {
  return {
    id,
    title: id,
    appName: "App",
    category,
    year: 2026,
    description: "",
    author: { name: "a", emoji: "😀" },
    media: [],
    likes: 0,
    createdAt: "2026-12-01",
  };
}

const recaps = [recap("m1", "music"), recap("m2", "music"), recap("g1", "game")];

describe("filterByCategory", () => {
  it("all なら全件を返す", () => {
    expect(filterByCategory(recaps, "all")).toHaveLength(3);
  });
  it("カテゴリで絞り込む", () => {
    expect(filterByCategory(recaps, "music").map((r) => r.id)).toEqual(["m1", "m2"]);
  });
  it("該当が無ければ空配列を返す", () => {
    expect(filterByCategory(recaps, "travel")).toEqual([]);
  });
});

describe("pickRelated", () => {
  it("自分自身を除き、同じカテゴリだけを返す", () => {
    expect(pickRelated(recaps, recaps[0]).map((r) => r.id)).toEqual(["m2"]);
  });
  it("limit 件までに切り詰める", () => {
    const many = [recap("a", "game"), recap("b", "game"), recap("c", "game"), recap("d", "game")];
    expect(pickRelated(many, many[0], 2)).toHaveLength(2);
  });
});

describe("formatRecapMeta", () => {
  it("アプリ名を大文字にして年を付ける", () => {
    expect(formatRecapMeta({ appName: "Music Wrapped", year: 2026 })).toBe("MUSIC WRAPPED · 2026");
  });
});

describe("mediaKindOf", () => {
  it("video/* は video、それ以外は image", () => {
    expect(mediaKindOf({ type: "video/mp4" })).toBe("video");
    expect(mediaKindOf({ type: "image/png" })).toBe("image");
  });
});
