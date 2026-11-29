import { useEffect, useState } from "react";
import { PawPrint } from "lucide-react";
import { getPageContent } from "../../features/pages/pagesApi";

// نمایش بخش‌ها؛ هم توی صفحه‌ی «درباره‌ی ما» و هم توی پیش‌نمایش ادمین استفاده میشه.
// همه‌چی به‌صورت متن ساده رندر میشه (نه HTML)، پس خطر XSS نداره.
export const BlocksView = ({ blocks }) => (
  <div className="space-y-5">
    {blocks.map((b, i) => {
      if (b.type === "heading") {
        return (
          <h3 key={i} className="pt-4 font-display text-xl font-bold text-paper first:pt-0 sm:text-2xl">
            {b.text}
          </h3>
        );
      }

      if (b.type === "quote") {
        return (
          <blockquote
            key={i}
            className="border-s-4 border-bronze bg-bronze/5 py-3 pe-4 ps-5 font-display text-base font-medium leading-9 text-paper/90 sm:text-lg"
          >
            {b.text}
          </blockquote>
        );
      }

      if (b.type === "list") {
        const items = b.text.split("\n").map((t) => t.trim()).filter(Boolean);
        return (
          <ul key={i} className="space-y-2.5">
            {items.map((item, j) => (
              <li key={j} className="flex items-start gap-3 text-sm leading-8 text-muted sm:text-base sm:leading-9">
                <PawPrint className="mt-2 h-4 w-4 shrink-0 text-bronze" strokeWidth={1.8} />
                <span className="min-w-0 break-words">{item}</span>
              </li>
            ))}
          </ul>
        );
      }

      return (
        <p key={i} className="whitespace-pre-line break-words text-sm leading-8 text-muted sm:text-base sm:leading-9">
          {b.text}
        </p>
      );
    })}
  </div>
);

// بخش آزاد صفحه‌ی «درباره‌ی ما»: هر چی کارفرما از پنل بنویسه؛ اگه چیزی ننوشته یا غیرفعاله، اصلاً دیده نمیشه
const AboutCustomSection = () => {
  const [page, setPage] = useState(null);

  useEffect(() => {
    let active = true;
    getPageContent("about")
      .then((res) => active && setPage(res.data.data))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (!page?.enabled || !page.blocks?.length) return null;

  return (
    <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 sm:pb-24">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-card p-6 sm:p-10">
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-bronze/15 blur-3xl" />
        <div className="relative">
          {page.title && (
            <h2 className="mb-6 font-display text-2xl font-black leading-[1.6] text-paper sm:mb-8 sm:text-3xl">
              {page.title}
            </h2>
          )}
          <BlocksView blocks={page.blocks} />
        </div>
      </div>
    </section>
  );
};

export default AboutCustomSection;