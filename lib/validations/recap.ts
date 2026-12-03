import { z } from "zod";
import { MESSAGES } from "../messages";
import { CATEGORY_IDS } from "../types";

export const RECAP_LIMITS = { title: 60, appName: 40, description: 300 } as const;

export const recapFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, MESSAGES.form.titleRequired)
    .max(RECAP_LIMITS.title, MESSAGES.form.titleTooLong(RECAP_LIMITS.title)),
  appName: z
    .string()
    .trim()
    .min(1, MESSAGES.form.appNameRequired)
    .max(RECAP_LIMITS.appName, MESSAGES.form.appNameTooLong(RECAP_LIMITS.appName)),
  category: z.enum(CATEGORY_IDS),
  description: z
    .string()
    .max(RECAP_LIMITS.description, MESSAGES.form.descriptionTooLong(RECAP_LIMITS.description)),
});

export type RecapFormValues = z.infer<typeof recapFormSchema>;
