"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createRecap } from "@/lib/api";
import { CATEGORIES, TONE_CLASSES } from "@/lib/categories";
import type { CategoryId } from "@/lib/types";

const MAX_FILES = 6;
const MAX_IMAGE_MB = 10;
const MAX_VIDEO_MB = 200;

type Status = "idle" | "submitting" | "done";

const inputClass =
  "w-full rounded-2xl border border-main-200 bg-white px-4 py-3 text-base outline-none transition-shadow placeholder:text-placeholder focus:border-main-400 focus:shadow-md";

export function UploadForm() {
  const [files, setFiles] = useState<File[]>([]);
  const [title, setTitle] = useState("");
  const [appName, setAppName] = useState("");
  const [category, setCategory] = useState<CategoryId>("music");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  const previews = useMemo(
    () => files.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [files],
  );
  useEffect(() => () => previews.forEach((p) => URL.revokeObjectURL(p.url)), [previews]);

  function addFiles(list: FileList | null) {
    if (!list) return;
    const accepted: File[] = [];
    for (const file of Array.from(list)) {
      const isImage = file.type.startsWith("image/");
      const isVideo = file.type.startsWith("video/");
      if (!isImage && !isVideo) {
        setError(`${file.name} は画像・動画ではないため追加できません。`);
        continue;
      }
      const limit = isVideo ? MAX_VIDEO_MB : MAX_IMAGE_MB;
      if (file.size > limit * 1024 * 1024) {
        setError(`${file.name} は大きすぎます (${isVideo ? "動画" : "画像"}は ${limit}MB まで)。`);
        continue;
      }
      accepted.push(file);
    }
    setFiles((prev) => {
      const next = [...prev, ...accepted];
      if (next.length > MAX_FILES) setError(`追加できるのは ${MAX_FILES} 件までです。`);
      else if (accepted.length === list.length) setError(null);
      return next.slice(0, MAX_FILES);
    });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (files.length === 0) {
      setError("画像または動画を1件以上選んでください。");
      return;
    }
    setError(null);
    setStatus("submitting");
    try {
      await createRecap({ title, appName, category, description, files });
      setStatus("done");
    } catch {
      setError("投稿に失敗しました。時間をおいてもう一度お試しください。");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div className="animate-fade-in-up flex flex-col items-center gap-4 rounded-4xl bg-primary-bg p-10 text-center">
        <span className="text-5xl" aria-hidden>
          🎉
        </span>
        <h2 className="text-2xl font-bold">投稿しました！</h2>
        <p className="text-main-body-lighter">あなたの Recap がみんなに届きます。</p>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-full bg-main-body px-6 text-sm font-bold text-white transition-all duration-200 hover:bg-main-900 active:scale-95"
        >
          Recap 一覧へ
        </Link>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8">
      <section aria-labelledby="media-label" className="flex flex-col gap-3">
        <h2 id="media-label" className="text-sm font-bold tracking-wider text-main-700">
          MEDIA <span className="font-normal">· 画像・動画 (最大 {MAX_FILES} 件)</span>
        </h2>
        <label className="flex cursor-pointer flex-col items-center gap-2 rounded-3xl border-2 border-dashed border-main-300 bg-main-25 px-4 py-10 text-center transition-colors hover:border-primary-darker hover:bg-primary-bg has-[:focus-visible]:border-primary-darker has-[:focus-visible]:bg-primary-bg">
          <span className="text-4xl" aria-hidden>
            📷
          </span>
          <span className="font-bold">タップして Recap を選ぶ</span>
          <span className="text-sm text-main-600">
            スクリーンショットや動画 (画像 {MAX_IMAGE_MB}MB / 動画 {MAX_VIDEO_MB}MB まで)
          </span>
          <input
            type="file"
            accept="image/*,video/*"
            multiple
            className="sr-only"
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </label>

        {previews.length > 0 && (
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {previews.map(({ file, url }, i) => (
              <li key={`${file.name}-${i}`} className="relative aspect-square">
                {file.type.startsWith("video/") ? (
                  <video
                    src={url}
                    muted
                    playsInline
                    className="h-full w-full rounded-2xl object-cover"
                  />
                ) : (
                  // blob: URL のプレビューは next/image で最適化できない
                  // oxlint-disable-next-line next/no-img-element
                  <img
                    src={url}
                    alt={file.name}
                    className="h-full w-full rounded-2xl object-cover"
                  />
                )}
                <button
                  type="button"
                  aria-label={`${file.name} を削除`}
                  onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                  className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-main-body text-sm text-white shadow-md transition-transform active:scale-90"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-bold tracking-wider text-main-700">TITLE</span>
        <input
          required
          maxLength={60}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="例: 今年は夜のドライブ音楽ばかり聴いていた"
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-bold tracking-wider text-main-700">APP</span>
        <input
          required
          maxLength={40}
          value={appName}
          onChange={(e) => setAppName(e.target.value)}
          placeholder="Recap を作ったアプリ名"
          className={inputClass}
        />
      </label>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 text-sm font-bold tracking-wider text-main-700">CATEGORY</legend>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <label key={c.id} className="cursor-pointer">
              <input
                type="radio"
                name="category"
                value={c.id}
                checked={category === c.id}
                onChange={() => setCategory(c.id)}
                className="peer sr-only"
              />
              <span
                className={`inline-flex h-10 items-center gap-1 rounded-full px-4 text-sm font-bold transition-all duration-200 active:scale-95 peer-focus-visible:ring-2 peer-focus-visible:ring-main-body peer-focus-visible:ring-offset-2 ${
                  category === c.id
                    ? TONE_CLASSES[c.tone].badge
                    : "bg-main-100 text-main-900 hover:bg-main-200"
                }`}
              >
                <span aria-hidden>{c.emoji}</span>
                {c.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-bold tracking-wider text-main-700">
          COMMENT <span className="font-normal">· 任意</span>
        </span>
        <textarea
          rows={4}
          maxLength={300}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="今年の Recap を一言で。"
          className={`${inputClass} resize-none`}
        />
      </label>

      {error && (
        <p role="alert" className="rounded-2xl bg-danger-bg px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-bold text-primary-text transition-all duration-200 ease-out hover:bg-primary-dark active:scale-95 active:bg-primary-darker disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "投稿中…" : "Recap を投稿する"}
      </button>
    </form>
  );
}
