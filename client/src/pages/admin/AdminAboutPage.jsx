import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Check, Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { getPageContent, savePageContent } from "../../features/pages/pagesApi";
import { BlocksView } from "../../components/about/AboutCustomSection";

const TYPES = {
  heading: { label: "عنوان", hint: "یک تیتر کوتاه", rows: 1 },
  paragraph: { label: "پاراگراف", hint: "متن دلخواه. با Enter خط جدید بزنید.", rows: 5 },
  list: { label: "لیست", hint: "هر خط یک مورد", rows: 4 },
  quote: { label: "نقل‌قول", hint: "یک جمله‌ی مهم یا شعار", rows: 2 },
};

const input =
  "w-full rounded-xl border border-line bg-well px-3.5 py-2.5 text-sm leading-7 text-paper placeholder:text-muted focus:border-sage focus:outline-none";

const AdminAboutPage = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null); // { ok, text }
  const [enabled, setEnabled] = useState(true);
  const [title, setTitle] = useState("");
  const [blocks, setBlocks] = useState([]);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    getPageContent("about")
      .then((res) => {
        const d = res.data.data;
        setEnabled(d.enabled ?? true);
        setTitle(d.title ?? "");
        setBlocks(d.blocks ?? []);
      })
      .catch(() => setMessage({ ok: false, text: "دریافت محتوا با خطا مواجه شد" }))
      .finally(() => setLoading(false));
  }, []);

  const update = (i, patch) => setBlocks((bs) => bs.map((b, idx) => (idx === i ? { ...b, ...patch } : b)));
  const remove = (i) => setBlocks((bs) => bs.filter((_, idx) => idx !== i));
  const add = (type) => setBlocks((bs) => [...bs, { type, text: "" }]);
  const move = (i, dir) =>
    setBlocks((bs) => {
      const j = i + dir;
      if (j < 0 || j >= bs.length) return bs;
      const next = [...bs];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  const save = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const res = await savePageContent("about", { enabled, title, blocks });
      setBlocks(res.data.data.blocks); // بخش‌های خالی حذف شدن
      setMessage({ ok: true, text: "ذخیره شد و در صفحه‌ی «درباره‌ی ما» نمایش داده می‌شود" });
    } catch (err) {
      setMessage({ ok: false, text: err.response?.data?.message || "ذخیره با خطا مواجه شد" });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="p-6 text-sm text-muted">در حال بارگذاری...</p>;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-xl font-bold text-paper sm:text-2xl">بخش آزاد صفحه‌ی «درباره‌ی ما»</h1>
        <p className="mt-1.5 text-sm leading-7 text-muted">
          هر متنی که اینجا بنویسید، در انتهای صفحه‌ی «درباره‌ی ما» نمایش داده می‌شود. فقط متن ساده است و نیازی به کدنویسی نیست.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-card p-4">
        <label className="flex cursor-pointer items-center gap-3 text-sm text-paper">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
            className="h-4 w-4 accent-[var(--color-bronze,#c8a165)]"
          />
          نمایش این بخش در سایت
        </label>

        <button
          type="button"
          onClick={() => setPreview((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-muted transition-colors hover:border-bronze/50 hover:text-paper"
        >
          {preview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          {preview ? "بستن پیش‌نمایش" : "پیش‌نمایش"}
        </button>
      </div>

      <div>
        <label className="mb-1.5 block text-sm text-paper">عنوان بخش (اختیاری)</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} placeholder="مثلاً: پیام مدیر فروشگاه" className={input} />
      </div>

      {preview ? (
        <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
          {title && <h2 className="mb-6 font-display text-2xl font-black text-paper">{title}</h2>}
          {blocks.some((b) => b.text.trim()) ? (
            <BlocksView blocks={blocks.filter((b) => b.text.trim())} />
          ) : (
            <p className="text-sm text-muted">هنوز چیزی ننوشته‌اید.</p>
          )}
        </div>
      ) : (
        <>
          <ol className="space-y-3">
            {blocks.length === 0 && (
              <li className="rounded-2xl border border-dashed border-line p-8 text-center text-sm text-muted">
                هنوز بخشی اضافه نشده. از دکمه‌های پایین شروع کنید.
              </li>
            )}

            {blocks.map((b, i) => (
              <li key={i} className="rounded-2xl border border-line bg-card p-3.5 sm:p-4">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-bronze/15 px-3 py-0.5 text-xs font-medium text-bronze">{TYPES[b.type].label}</span>
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="انتقال به بالا" className="rounded-lg p-2 text-muted hover:text-paper disabled:opacity-30">
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === blocks.length - 1} aria-label="انتقال به پایین" className="rounded-lg p-2 text-muted hover:text-paper disabled:opacity-30">
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => remove(i)} aria-label="حذف" className="rounded-lg p-2 text-danger hover:bg-danger/10">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <textarea
                  value={b.text}
                  onChange={(e) => update(i, { text: e.target.value })}
                  rows={TYPES[b.type].rows}
                  maxLength={3000}
                  placeholder={TYPES[b.type].hint}
                  className={`${input} resize-y`}
                />
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap gap-2">
            {Object.entries(TYPES).map(([type, { label }]) => (
              <button
                key={type}
                type="button"
                onClick={() => add(type)}
                disabled={blocks.length >= 40}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs text-paper transition-colors hover:border-bronze/50 hover:text-bronze disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>
        </>
      )}

      <div className="sticky bottom-0 -mx-1 flex flex-wrap items-center gap-3 border-t border-line bg-ink/90 px-1 py-3 backdrop-blur">
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-bronze px-7 py-2.5 text-sm font-medium text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          <Check className="h-4 w-4" />
          {saving ? "در حال ذخیره..." : "ذخیره"}
        </button>
        {message && (
          <p role="status" className={`text-sm ${message.ok ? "text-sage" : "text-danger"}`}>
            {message.text}
          </p>
        )}
      </div>
    </div>
  );
};

export default AdminAboutPage;