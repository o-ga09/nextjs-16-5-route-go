"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Alert } from "@/components/common/alert";
import { Field, FieldGroup, FieldLabel } from "@/components/common/field";
import { Stack } from "@/components/common/stack";
import { Button } from "@/components/ui/button";
import { RadioChip } from "@/components/ui/chip";
import { Input, Textarea } from "@/components/ui/input";
import { useMediaFiles } from "@/hooks/use-media-files";
import { createRecap } from "@/lib/api";
import { CATEGORIES } from "@/lib/categories";
import { ACTIONS, MESSAGES } from "@/lib/messages";
import { MEDIA_LIMITS } from "@/lib/validations/media";
import { RECAP_LIMITS, recapFormSchema, type RecapFormValues } from "@/lib/validations/recap";
import { MediaDropzone } from "./media-dropzone";
import { MediaPreviewList } from "./media-preview-list";
import { UploadSuccess } from "./upload-success";

export function UploadForm() {
  const media = useMediaFiles();
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RecapFormValues>({
    resolver: zodResolver(recapFormSchema),
    defaultValues: { title: "", appName: "", category: "music", description: "" },
  });
  const category = useWatch({ control, name: "category" });

  const onSubmit = handleSubmit(async (values) => {
    if (media.files.length === 0) {
      media.setError(MESSAGES.media.required);
      return;
    }
    setSubmitError(null);
    try {
      await createRecap({ ...values, files: media.files });
      setDone(true);
    } catch {
      setSubmitError(MESSAGES.form.submitFailed);
    }
  });

  if (done) return <UploadSuccess />;

  const errorMessage = media.error ?? submitError;

  return (
    <form onSubmit={onSubmit} noValidate>
      <Stack gap={8}>
        <Stack gap={3}>
          <FieldLabel id="media-label" hint={`画像・動画 (最大 ${MEDIA_LIMITS.maxFiles} 件)`}>
            MEDIA
          </FieldLabel>
          <MediaDropzone onSelect={media.add} />
          {media.previews.length > 0 && (
            <MediaPreviewList previews={media.previews} onRemove={media.remove} />
          )}
        </Stack>

        <Field label="TITLE" error={errors.title?.message}>
          <Input
            maxLength={RECAP_LIMITS.title}
            placeholder="例: 今年は夜のドライブ音楽ばかり聴いていた"
            aria-invalid={!!errors.title}
            {...register("title")}
          />
        </Field>

        <Field label="APP" error={errors.appName?.message}>
          <Input
            maxLength={RECAP_LIMITS.appName}
            placeholder="Recap を作ったアプリ名"
            aria-invalid={!!errors.appName}
            {...register("appName")}
          />
        </Field>

        <FieldGroup legend="CATEGORY">
          {CATEGORIES.map((c) => (
            <RadioChip
              key={c.id}
              value={c.id}
              tone={c.tone}
              selected={category === c.id}
              {...register("category")}
            >
              <span aria-hidden>{c.emoji}</span>
              {c.label}
            </RadioChip>
          ))}
        </FieldGroup>

        <Field label="COMMENT" hint="任意" error={errors.description?.message}>
          <Textarea
            rows={4}
            maxLength={RECAP_LIMITS.description}
            placeholder="今年の Recap を一言で。"
            aria-invalid={!!errors.description}
            {...register("description")}
          />
        </Field>

        {errorMessage && <Alert>{errorMessage}</Alert>}

        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "投稿中…" : ACTIONS.post}
        </Button>
      </Stack>
    </form>
  );
}
