import { useEffect, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { getPageContent, savePageContent } from "../../features/pages/pagesApi";
import { HOME_ABOUT_DEFAULTS } from "../../components/home/HomeAboutTeaser";

const input =
  "w-full rounded-xl border border-line bg-well px-3.5 py-2.5 text-sm leading-7 text-paper placeholder:text-muted focus:border-sage focus:outline-none";

const Field = ({ label, hint, children }) => (
  <div>
    <label className="mb-1.5 block text-sm text-paper">{label}</label>
    {children}
    {hint && <p className="mt-1.5 text-xs leading-6 text-muted">{hint}</p>}
  </div>
);

const AdminHomeAboutPage = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [enabled, setEnabled] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [highlights, setHighlights] = useState("");
  const [ctaText, setCtaText] = useState("");

  const fillDefaults = () => {
    setTitle(HOME_ABOUT_DEFAULTS.title);
    setDescription(HOME_ABOUT_DEFAULTS.description);
    setHighlights(HOME_ABOUT_DEFAULTS.highlights.join("\n"));
    setCtaText(HOME_ABOUT_DEFAULTS.ctaText);
  };

  useEffect(() => {
    getPageContent("home-about")
      .then((res) => {
        const d = res.data.data;
        if (!d._id) return fillDefaults(); // هنوز ذخیره نشده: متن پیش‌فرض رو توی فرم نشون بده
        setEnabled(d.enabled);
        setTitle(d.title || HOME_ABOUT_DEFAULTS.title);
        setDescription(d.blocks?.find((b) => b.type === "paragraph")?.text || HOME_ABOUT_DEFAULTS.description);
        setHighlights(d.blocks?.find((b) => b.type === "list")?.text || HOME_ABOUT_DEFAULTS.highlights.join("\n"));
        setCtaText(d.ctaText || HOME_ABOUT_DEFAULTS.ctaText);
      })
      .catch(() => {
        fillDefaults();
        setMessage({ ok: false, text: "دریافت محتوا با خطا مواجه شد" });
      })
      .finally(() => setLoading(false));
  }, []);

  const save = async () => {
    setSaving(true);
    setMessage(null);
    try {
      await savePageContent("home-about", {
        enabled,
        title,
        ctaText,
        blocks: [
          { type: "paragraph", text: description },
          { type: "list", text: highlights },
        ],
      });
      setMessage({ ok: true, text: "ذخیره شد و در صفحه‌ی اصلی نمایش داده می‌شود" });
    } catch (err) {
      setMessage({ ok: false, text: err.response?.data?.message || "ذخیره با خطا مواجه شد" });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="p-6 text-sm text-muted">در حال بارگذاری...</p>;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-xl font-bold text-paper sm:text-2xl">بخش «درباره‌ی ما» در صفحه‌ی اصلی</h1>
        <p className="mt-1.5 text-sm leading-7 text-muted">
          متن این کارت که در صفحه‌ی اصلی نمایش داده می‌شود را اینجا تغییر دهید. با کلیک روی آن، کاربر به صفحه‌ی «درباره‌ی ما» می‌رود.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-card p-4">
        <label className="flex cursor-pointer items-center gap-3 text-sm text-paper">
          <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} className="h-4 w-4 accent-[var(--color-bronze,#c8a165)]" />
          نمایش این بخش در صفحه‌ی اصلی
        </label>
        <button
          type="button"
          onClick={fillDefaults}
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-muted transition-colors hover:border-bronze/50 hover:text-paper"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          بازگشت به متن پیش‌فرض
        </button>
      </div>

      <Field label="عنوان" hint="با «؛» جمله را دو بخش کنید تا بخش دوم برنزی و برجسته شود.">
        <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} className={input} />
      </Field>

      <Field label="توضیح کوتاه">
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} maxLength={3000} className={`${input} resize-y`} />
      </Field>

      <Field label="ویژگی‌های برجسته" hint="هر خط یک مورد؛ حداکثر ۴ مورد نمایش داده می‌شود.">
        <textarea value={highlights} onChange={(e) => setHighlights(e.target.value)} rows={4} className={`${input} resize-y`} />
      </Field>

      <Field label="متن دکمه">
        <input value={ctaText} onChange={(e) => setCtaText(e.target.value)} maxLength={60} className={input} />
      </Field>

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

export default AdminHomeAboutPage;