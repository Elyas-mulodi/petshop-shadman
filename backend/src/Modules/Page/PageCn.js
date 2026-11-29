import asyncHandler from "express-async-handler";
import PageContent, { PAGE_KEYS } from "./PageMd.js";

const assertKey = (req, res) => {
  if (!PAGE_KEYS.includes(req.params.key)) {
    res.status(404);
    throw new Error("صفحه پیدا نشد");
  }
};

// ---------- عمومی: محتوای یک صفحه (اگه هنوز ذخیره نشده، خالی و غیرفعال) ----------
export const getPage = asyncHandler(async (req, res) => {
  assertKey(req, res);
  const page = await PageContent.findOne({ key: req.params.key }).lean();

  res.status(200).json({
    success: true,
    // بدون _id یعنی هنوز ذخیره نشده (فرانت‌اند در این حالت متن پیش‌فرض خودش رو نشون میده)
    data: page ?? { key: req.params.key, enabled: false, title: "", ctaText: "", blocks: [] },
  });
});

// ---------- ادمین: ذخیره‌ی محتوا ----------
export const savePage = asyncHandler(async (req, res) => {
  assertKey(req, res);
  const { enabled, title, ctaText, blocks } = req.body;

  // بخش‌های خالی ذخیره نمی‌شن
  const cleanBlocks = blocks
    .map((b) => ({ type: b.type, text: b.text.trim() }))
    .filter((b) => b.text.length > 0);

  const page = await PageContent.findOneAndUpdate(
    { key: req.params.key },
    { $set: { enabled, title, blocks: cleanBlocks, ...(ctaText !== undefined && { ctaText }) } },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
  );

  res.status(200).json({ success: true, data: page });
});