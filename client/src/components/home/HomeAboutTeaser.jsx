import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpLeft, Bone, Check, Heart, PawPrint } from "lucide-react";
import { getPageContent } from "../../features/pages/pagesApi";

const ease = [0.22, 1, 0.36, 1];

/* ============================================================
   متن‌های پیش‌فرض: تا وقتی ادمین چیزی ذخیره نکرده، همین‌ها نمایش داده میشن.
   نکته: توی عنوان، با «؛» جمله رو دو بخش کن تا بخش دوم کم‌رنگ‌تر نشون داده بشه.
   ============================================================ */
export const HOME_ABOUT_DEFAULTS = {
  title: "ما فقط کالا نمی‌فروشیم؛ همراه حیوان خانگی شما هستیم",
  description:
    "فاکسی پت با یک هدف شروع شد: اینکه پیدا کردن غذا و لوازم اصیل و باکیفیت برای حیوان خانگی، ساده و مطمئن باشد. بیایید بیشتر با هم آشنا شویم.",
  highlights: ["ضمانت اصالت کالا", "مشاوره‌ی صادقانه", "ارسال به سراسر کشور"],
  ctaText: "بیشتر درباره‌ی ما بخوانید",
};

// ادمین: عنوان = title، توضیح = اولین بلوک paragraph، ویژگی‌ها = بلوک list (هر خط یک مورد)
const resolveContent = (page) => {
  const d = HOME_ABOUT_DEFAULTS;
  if (!page?._id) return { ...d, visible: true }; // هنوز ذخیره نشده یا سرور جواب نداده: پیش‌فرض

  const paragraph = page.blocks?.find((b) => b.type === "paragraph")?.text;
  const list = page.blocks?.find((b) => b.type === "list")?.text;
  const highlights = list ? list.split("\n").map((t) => t.trim()).filter(Boolean).slice(0, 4) : null;

  return {
    visible: page.enabled !== false,
    title: page.title || d.title,
    description: paragraph || d.description,
    highlights: highlights?.length ? highlights : d.highlights,
    ctaText: page.ctaText || d.ctaText,
  };
};

const Headline = ({ text }) => {
  const i = text.indexOf("؛");
  if (i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i + 1)} <span className="text-ink/55">{text.slice(i + 1).trim()}</span>
    </>
  );
};

// مدار چرخان: هسته‌ی تیره با پنجه، دو ماهواره‌ی استخوان و قلب که دورش می‌چرخن.
// ماهواره‌ها ضدچرخش دارن تا آیکون‌ها همیشه صاف بمونن. اندازه با breakpoint عوض میشه.
const Satellite = ({ reduce, className, children }) => (
  <div className={`absolute ${className}`}>
    <motion.div
      animate={reduce ? undefined : { rotate: -360 }}
      transition={{ duration: 36, ease: "linear", repeat: Infinity }}
      className="flex h-full w-full items-center justify-center"
    >
      {children}
    </motion.div>
  </div>
);

const Cluster = ({ reduce }) => (
  <div aria-hidden className="relative mx-auto aspect-square w-44 sm:w-56 lg:w-80">
    {/* حلقه‌های ثابت پشت */}
    <span className="absolute inset-0 rounded-full border border-ink/15" />
    <span className="absolute inset-[9%] rounded-full bg-paper/25 backdrop-blur-sm" />

    {/* مدار چرخان */}
    <motion.div
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ duration: 36, ease: "linear", repeat: Infinity }}
      className="absolute inset-0"
    >
      <span className="absolute inset-0 rounded-full border border-dashed border-ink/35" />

      <Satellite
        reduce={reduce}
        className="left-1/2 top-0 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage shadow-lg shadow-ink/20 sm:h-14 sm:w-14 lg:h-20 lg:w-20"
      >
        <Heart className="h-1/2 w-1/2 text-ink" fill="currentColor" strokeWidth={0} />
      </Satellite>

      <Satellite
        reduce={reduce}
        className="bottom-[14%] end-[2%] h-11 w-11 rounded-full bg-paper shadow-lg shadow-ink/20 sm:h-12 sm:w-12 lg:h-16 lg:w-16"
      >
        <Bone className="h-1/2 w-1/2 -rotate-45 text-ink" strokeWidth={1.8} />
      </Satellite>

      <span className="absolute start-[6%] top-[22%] h-2 w-2 rounded-full bg-ink/70 lg:h-3 lg:w-3" />
    </motion.div>

    {/* هسته */}
    <div className="absolute inset-[22%] flex items-center justify-center rounded-full bg-ink shadow-2xl shadow-ink/40 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-12">
      <PawPrint className="h-1/2 w-1/2 text-bronze" strokeWidth={1.4} />
    </div>
  </div>
);

const HomeAboutTeaser = () => {
  const reduce = useReducedMotion();
  const [page, setPage] = useState(null);

  useEffect(() => {
    let active = true;
    getPageContent("home-about")
      .then((res) => active && setPage(res.data.data))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const content = resolveContent(page);
  if (!content.visible) return null;

  return (
    <section aria-label="درباره‌ی ما" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease }}
      >
        <Link
          to="/about"
          aria-label={`${content.ctaText}: درباره‌ی ما`}
          className="group relative block overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-bronze via-bronze to-sage p-5 text-ink shadow-xl shadow-bronze/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-bronze/40 sm:rounded-[2.5rem] sm:p-10 lg:p-14"
        >
          {/* رنگ‌های اضافه: سبز گوشه، ردپای تزئینی */}
          <div aria-hidden className="pointer-events-none absolute -bottom-20 -start-16 h-56 w-56 rounded-full bg-sage/50 blur-3xl" />
          <PawPrint aria-hidden className="pointer-events-none absolute -end-6 -top-6 h-32 w-32 rotate-12 text-ink/[0.07] sm:h-48 sm:w-48" strokeWidth={1} />
          <PawPrint aria-hidden className="pointer-events-none absolute bottom-3 end-[45%] hidden h-20 w-20 -rotate-12 text-ink/[0.06] lg:block" strokeWidth={1} />

          <div className="relative grid items-center gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
            {/* تصویر: موبایل بالا */}
            <div className="lg:order-2">
              <Cluster reduce={reduce} />
            </div>

            {/* متن */}
            <div className="min-w-0 lg:order-1">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-ink/10 px-3 py-1 text-[11px] font-medium sm:text-xs">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ink" />
                درباره‌ی فاکسی پت
              </p>

              <h2 className="font-display text-2xl font-black leading-[1.7] sm:text-3xl lg:text-4xl lg:leading-[1.65]">
                <Headline text={content.title} />
              </h2>

              <p className="mt-3 max-w-xl whitespace-pre-line text-sm leading-8 text-ink/75 sm:mt-4 sm:text-base sm:leading-9">
                {content.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {content.highlights.map((h) => (
                  <li key={h} className="inline-flex items-center gap-1.5 rounded-full bg-ink/10 px-3 py-1.5 text-xs font-medium sm:text-sm">
                    <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.6} />
                    {h}
                  </li>
                ))}
              </ul>

              {/* موبایل: دکمه‌ی تمام‌عرض (هدف لمس بزرگ)؛ از sm به بالا: اندازه‌ی محتوا */}
              <span className="relative mt-6 flex w-full items-center justify-between gap-3 overflow-hidden rounded-full bg-ink py-2 pl-2 pr-6 text-sm font-medium text-paper transition-all duration-300 group-hover:pr-7 sm:inline-flex sm:w-auto sm:justify-start sm:gap-4">
                <span aria-hidden className="pointer-events-none absolute inset-y-0 start-0 w-1/3 -translate-x-full skew-x-12 bg-paper/15 transition-transform duration-700 group-hover:translate-x-[300%]" />
                {content.ctaText}
                <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bronze text-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5">
                  <ArrowUpLeft className="h-4 w-4" />
                </span>
              </span>
            </div>
          </div>
        </Link>
      </motion.div>
    </section>
  );
};

export default HomeAboutTeaser;