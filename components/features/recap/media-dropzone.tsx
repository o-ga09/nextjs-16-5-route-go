import { MEDIA_LIMITS } from "@/lib/validations/media";

/** 画像・動画を選ぶ領域。キーボード操作でもフォーカスが分かるようにしている */
export function MediaDropzone({ onSelect }: { onSelect: (files: FileList | null) => void }) {
  return (
    <label className="flex cursor-pointer flex-col items-center gap-2 rounded-3xl border-2 border-dashed border-main-300 bg-main-25 px-4 py-10 text-center transition-colors hover:border-primary-darker hover:bg-primary-bg has-[:focus-visible]:border-primary-darker has-[:focus-visible]:bg-primary-bg">
      <span className="text-4xl" aria-hidden>
        📷
      </span>
      <span className="font-bold">タップして Recap を選ぶ</span>
      <span className="text-sm text-main-600">
        スクリーンショットや動画 (画像 {MEDIA_LIMITS.maxImageMB}MB / 動画 {MEDIA_LIMITS.maxVideoMB}
        MB まで)
      </span>
      <input
        type="file"
        accept="image/*,video/*"
        multiple
        className="sr-only"
        onChange={(e) => {
          onSelect(e.target.files);
          e.target.value = "";
        }}
      />
    </label>
  );
}
