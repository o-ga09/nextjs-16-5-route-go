import type { Metadata } from "next";
import { UploadForm } from "@/components/upload-form";

export const metadata: Metadata = {
  title: "Recap を投稿する | RecapShare",
};

export default function NewRecapPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <p className="text-xs font-bold tracking-wider text-pink">POST</p>
      <h1 className="mb-2 mt-1 text-3xl font-bold">Recap を投稿する</h1>
      <p className="mb-10 text-main-body-lighter">
        アプリが作ってくれた1年の Recap を、画像や動画で共有しましょう。
      </p>
      <UploadForm />
    </main>
  );
}
