import { describe, expect, it } from "vitest";
import { RECAP_LIMITS, recapFormSchema } from "@/lib/validations/recap";

const valid = { title: "タイトル", appName: "App", category: "music", description: "" };

describe("recapFormSchema", () => {
  it("正しい入力を受け付ける", () => {
    expect(recapFormSchema.safeParse(valid).success).toBe(true);
  });

  it.each([
    ["タイトルが空白のみ", { ...valid, title: "   " }],
    ["タイトルが長すぎる", { ...valid, title: "a".repeat(RECAP_LIMITS.title + 1) }],
    ["アプリ名が空", { ...valid, appName: "" }],
    ["不明なカテゴリ", { ...valid, category: "unknown" }],
    ["コメントが長すぎる", { ...valid, description: "a".repeat(RECAP_LIMITS.description + 1) }],
  ])("%s は拒否する", (_name, input) => {
    expect(recapFormSchema.safeParse(input).success).toBe(false);
  });
});
