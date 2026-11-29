import { z } from "zod";
import { BLOCK_TYPES } from "./PageMd.js";

const blockSchema = z.object({
  type: z.enum(BLOCK_TYPES),
  text: z.string().max(3000, "هر بخش حداکثر ۳۰۰۰ کاراکتر می‌تونه باشه"),
});

export const savePageSchema = z.object({
  enabled: z.boolean(),
  title: z.string().trim().max(120, "عنوان حداکثر ۱۲۰ کاراکتر"),
  ctaText: z.string().trim().max(60, "متن دکمه حداکثر ۶۰ کاراکتر").optional(),
  blocks: z.array(blockSchema).max(40, "حداکثر ۴۰ بخش مجازه"),
});