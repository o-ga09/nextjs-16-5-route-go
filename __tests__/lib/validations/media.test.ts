import { describe, expect, it } from "vitest";
import { MEDIA_LIMITS, addMediaFiles, validateMediaFile } from "@/lib/validations/media";

const MB = 1024 * 1024;
const image = (name: string, size = 1 * MB) => ({ name, type: "image/png", size });
const video = (name: string, size = 1 * MB) => ({ name, type: "video/mp4", size });

describe("validateMediaFile", () => {
  it.each([
    ["画像", image("a.png"), false],
    ["動画", video("a.mp4"), false],
    ["画像・動画以外", { name: "a.pdf", type: "application/pdf", size: 1 }, true],
    ["上限ちょうどの画像", image("a.png", MEDIA_LIMITS.maxImageMB * MB), false],
    ["上限超過の画像", image("a.png", MEDIA_LIMITS.maxImageMB * MB + 1), true],
    ["上限超過の動画", video("a.mp4", MEDIA_LIMITS.maxVideoMB * MB + 1), true],
    ["画像上限を超える動画は許可", video("a.mp4", MEDIA_LIMITS.maxImageMB * MB + 1), false],
  ])("%s", (_name, file, hasError) => {
    expect(validateMediaFile(file) !== null).toBe(hasError);
  });
});

describe("addMediaFiles", () => {
  it("問題なければそのまま追加する", () => {
    const { files, error } = addMediaFiles([image("a.png")], [image("b.png")]);
    expect(files.map((f) => f.name)).toEqual(["a.png", "b.png"]);
    expect(error).toBeNull();
  });

  it("不正なファイルは除外して最初のエラーを返す", () => {
    const { files, error } = addMediaFiles(
      [],
      [{ name: "a.pdf", type: "application/pdf", size: 1 }, image("b.png")],
    );
    expect(files.map((f) => f.name)).toEqual(["b.png"]);
    expect(error).toContain("a.pdf");
  });

  it("上限件数を超える分は切り捨ててエラーを返す", () => {
    const current = Array.from({ length: MEDIA_LIMITS.maxFiles }, (_, i) => image(`${i}.png`));
    const { files, error } = addMediaFiles(current, [image("extra.png")]);
    expect(files).toHaveLength(MEDIA_LIMITS.maxFiles);
    expect(error).not.toBeNull();
  });
});
