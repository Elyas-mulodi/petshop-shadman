import { Link } from "react-router-dom";
import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ArrowLeft, Bird, Bone, Clock, Fish, Heart, MapPin, PawPrint, Phone } from "lucide-react";
import { toPersianDigits } from "../../utils/authHelpers";
import AboutCustomSection from "../../components/about/AboutCustomSection";

const ease = [0.22, 1, 0.36, 1];

/* ============================================================
   محتوای صفحه: متن‌ها و اطلاعات تماس رو فقط از همین‌جا عوض کن
   ============================================================ */
const BRAND = "فاکسی پت";

const CONTACT = {
  phone: "09120000000", // ← شماره‌ی واقعی (انگلیسی؛ برای لینک تماس)
  phoneLabel: "۰۹۱۲ ۰۰۰ ۰۰۰۰", // ← همون شماره، برای نمایش
  address: "آدرس فروشگاه را اینجا بنویسید", // ← آدرس واقعی
  hours: "همه‌روزه، ۹ تا ۲۱", // ← ساعت کاری واقعی
};

const MANIFESTO = [
  {
    title: "اصل بودن، بدون تعارف",
    text: "کالاها را از تأمین‌کننده‌های معتبر می‌خریم و تاریخ مصرف و اصالت هر محصول را پیش از ارسال بررسی می‌کنیم.",
  },
  {
    title: "مشاوره‌ای که فروش‌محور نیست",
    text: "اگر محصولی به کار شما و حیوانتان نمی‌آید، همان را می‌گوییم و گزینه‌ی مناسب‌تر را معرفی می‌کنیم.",
  },
  {
    title: "حیوان شما، اولویت ماست",
    text: "هر پیشنهادمان را همان‌طور می‌دهیم که برای حیوان خانگی خودمان می‌دهیم؛ سلامت او معیار اصلی است.",
  },
  {
    title: "بسته‌بندی با وسواس",
    text: "سفارش‌ها محکم بسته‌بندی می‌شوند و با کد رهگیری به سراسر کشور می‌روند، تا همان‌طور که باید به دستتان برسند.",
  },
];

const STEPS = [
  { title: "انتخاب", text: "محصول مناسب سگ، گربه یا دیگر حیوانات خانگی‌تان را پیدا کنید." },
  { title: "ثبت و پرداخت", text: "سفارش را با پرداخت امن آنلاین نهایی کنید." },
  { title: "آماده‌سازی", text: "کالا را بررسی و با دقت بسته‌بندی می‌کنیم." },
  { title: "تحویل", text: "با کد رهگیری، سفارش را تا درِ خانه پیگیری کنید." },
];

const COLLAGE = [
  { icon: PawPrint, cls: "start-[6%] top-[6%] h-28 w-28 -rotate-6 bg-bronze text-ink sm:h-36 sm:w-36", delay: 0 },
  { icon: Bone, cls: "end-[4%] top-[2%] h-24 w-24 rotate-6 bg-card text-bronze sm:h-32 sm:w-32", delay: 0.4 },
  { icon: Bird, cls: "start-[2%] bottom-[8%] h-24 w-24 rotate-3 bg-sage/20 text-sage sm:h-32 sm:w-32", delay: 0.8 },
  { icon: Fish, cls: "end-[14%] bottom-[2%] h-28 w-28 -rotate-3 bg-card text-sage sm:h-36 sm:w-36", delay: 1.2 },
];

const Reveal = ({ children, className = "", delay = 0 }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// یک مرحله: وقتی اسکرول بهش می‌رسه، دایره‌ی شماره پر و رنگ‌ش عوض میشه
const TimelineStep = ({ step, index, reduce }) => {
  const ref = useRef(null);
  const seen = useInView(ref, { margin: "0px 0px -42% 0px", once: true });
  const active = reduce || seen;
  const alt = index % 2 === 1;

  return (
    <li ref={ref} className="relative pb-12 last:pb-0 lg:pb-16">
      <div className={`flex items-start gap-5 ps-16 lg:ps-0 ${alt ? "lg:flex-row-reverse" : ""}`}>
        <span
          className={`absolute start-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 font-display text-xl font-black transition-all duration-500 lg:start-1/2 lg:translate-x-1/2 ${
            active
              ? "scale-110 border-bronze bg-bronze text-ink shadow-lg shadow-bronze/30"
              : "border-line bg-ink text-muted"
          }`}
        >
          {toPersianDigits(index + 1)}
          {active && !reduce && (
            <motion.span
              aria-hidden
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ scale: 1.9, opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="absolute inset-0 rounded-full border-2 border-bronze"
            />
          )}
        </span>

        <div
          className={`min-w-0 transition-all duration-500 lg:w-[calc(50%-3.5rem)] ${
            active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-40"
          } ${alt ? "lg:text-end" : "lg:text-start"}`}
        >
          <h3 className={`font-display text-xl font-bold transition-colors duration-500 sm:text-2xl ${active ? "text-bronze" : "text-paper"}`}>
            {step.title}
          </h3>
          <p className="mt-2 text-sm leading-8 text-muted sm:text-base sm:leading-9">{step.text}</p>
        </div>
      </div>
    </li>
  );
};

const AboutPage = () => {
  const reduce = useReducedMotion();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 65%", "end 65%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <div className="overflow-x-clip">
      {/* ---------- هیرو تایپوگرافیک + کلاژ ---------- */}
      <section className="relative">
        <div aria-hidden className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-bronze/15 blur-3xl" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            WebkitMaskImage: "linear-gradient(to bottom, #000, transparent 80%)",
            maskImage: "linear-gradient(to bottom, #000, transparent 80%)",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:px-8 lg:pb-28 lg:pt-24">
          <div>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3.5 py-1.5 text-xs text-muted backdrop-blur"
            >
              <Heart className="h-3.5 w-3.5 text-bronze" fill="currentColor" />
              درباره‌ی {BRAND}
            </motion.p>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.1 }}
              className="font-display text-[2.6rem] font-black leading-[1.35] text-paper sm:text-6xl lg:text-7xl"
            >
              <span className="block text-paper/40">هر حیوان خانگی</span>
              <span className="block">
                یک{" "}
                <span className="relative inline-block text-bronze">
                  عضو خانواده
                  <svg
                    aria-hidden
                    viewBox="0 0 220 14"
                    preserveAspectRatio="none"
                    className="absolute inset-x-0 -bottom-1 h-2.5 w-full text-bronze sm:-bottom-2 sm:h-3.5"
                  >
                    <path d="M2 9 C 30 2, 50 14, 80 7 S 140 2, 170 8 S 205 10, 218 5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
              <span className="block">است.</span>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-7 max-w-xl text-sm leading-8 text-paper/70 sm:text-base sm:leading-9"
            >
              ما یک فروشگاه تخصصی لوازم حیوانات خانگی هستیم؛ برای اینکه تهیه‌ی غذا، اکسسوری و لوازم بهداشتی
              باکیفیت، آسان و مطمئن باشد.
            </motion.p>
          </div>

          {/* کلاژ کاشی‌های کج و شناور */}
          <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
            <div aria-hidden className="absolute inset-[12%] rounded-[2.5rem] border border-dashed border-line" />
            {COLLAGE.map(({ icon: Icon, cls, delay }, i) => (
              <motion.div
                key={i}
                initial={reduce ? false : { opacity: 0, scale: 0.7 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.2 + delay / 3 },
                  scale: { duration: 0.6, ease, delay: 0.2 + delay / 3 },
                  y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay },
                }}
                className={`absolute flex items-center justify-center rounded-[2rem] border border-line shadow-xl shadow-black/30 ${cls}`}
              >
                <Icon className="h-1/2 w-1/2" strokeWidth={1.4} />
              </motion.div>
            ))}
            <span className="absolute inset-0 m-auto flex h-24 w-24 items-center justify-center rounded-full border border-bronze/40 bg-ink text-center font-display text-sm font-bold leading-5 text-bronze sm:h-28 sm:w-28">
              با عشق
              <br />
              برای شما
            </span>
          </div>
        </div>
      </section>

      {/* ---------- مانیفست: عنوان چسبان + ردیف‌های بزرگ ---------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="mb-3 text-xs font-medium text-sage">قولی که می‌دهیم</p>
              <h2 className="font-display text-3xl font-black leading-[1.5] text-paper sm:text-4xl lg:text-5xl">
                چهار اصل
                <br />
                که زیرشان <span className="text-bronze">نمی‌زنیم</span>
              </h2>
            </Reveal>
          </div>

          <ol className="divide-y divide-line border-y border-line">
            {MANIFESTO.map((item, i) => (
              <li key={item.title}>
                <Reveal className="group flex gap-4 py-6 transition-colors duration-300 sm:gap-8 sm:py-8">
                  <span
                    aria-hidden
                    className="w-12 shrink-0 font-display text-5xl font-black leading-none text-paper/10 transition-colors duration-300 group-hover:text-bronze sm:w-16 sm:text-6xl"
                  >
                    {toPersianDigits(i + 1)}
                  </span>
                  <div className="min-w-0 transition-transform duration-300 group-hover:-translate-x-1 sm:group-hover:-translate-x-2">
                    <h3 className="font-display text-lg font-bold text-paper sm:text-2xl">{item.title}</h3>
                    <p className="mt-2 text-sm leading-8 text-muted sm:text-base sm:leading-9">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- نقل‌قول تمام‌عرض روی زمینه‌ی برنزی ---------- */}
      <section className="relative overflow-hidden bg-bronze text-ink">
        <PawPrint
          aria-hidden
          className="pointer-events-none absolute -bottom-10 -left-6 h-56 w-56 -rotate-12 text-ink/10 sm:h-80 sm:w-80"
          strokeWidth={1}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -top-6 end-4 select-none font-display text-[10rem] font-black leading-none text-ink/10 sm:text-[16rem]"
        >
          ”
        </span>

        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <Reveal>
            <p className="font-display text-2xl font-black leading-[1.9] sm:text-4xl sm:leading-[1.8]">
              ما کالا نمی‌فروشیم؛ کمک می‌کنیم حیوان شما سالم‌تر و شادتر باشد.
            </p>
            <p className="mt-6 text-sm font-medium text-ink/70 sm:text-base">— تیم {BRAND}</p>
          </Reveal>
        </div>
      </section>

      {/* ---------- روند سفارش: خط زمانی ---------- */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Reveal className="mb-12 text-center sm:mb-16">
          <p className="mb-3 text-xs font-medium text-sage">روند سفارش</p>
          <h2 className="font-display text-3xl font-black text-paper sm:text-4xl">از انتخاب تا درِ خانه</h2>
        </Reveal>

        <ol ref={timelineRef} className="relative">
          {/* خط: مسیر کم‌رنگ + پرشونده‌ی برنزی بر اساس اسکرول؛ موبایل کنار، دسکتاپ وسط */}
          <span aria-hidden className="absolute bottom-6 top-6 start-[1.5rem] w-px bg-line lg:start-1/2" />
          <motion.span
            aria-hidden
            style={{ scaleY: reduce ? 1 : lineScale, transformOrigin: "top" }}
            className="absolute bottom-6 top-6 start-[calc(1.5rem-0.5px)] w-0.5 bg-gradient-to-b from-bronze to-bronze/60 lg:start-[calc(50%-0.5px)]"
          />

          {STEPS.map((step, i) => (
            <TimelineStep key={step.title} step={step} index={i} reduce={reduce} />
          ))}
        </ol>
      </section>

      {/* ---------- بخش آزاد: هر چی کارفرما از پنل ادمین بنویسه ---------- */}
      <AboutCustomSection />

      {/* ---------- تماس: شماره‌ی بزرگ ---------- */}
      <section className="relative overflow-hidden border-t border-line bg-card">
        <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-sage/15 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <Reveal>
            <p className="mb-3 text-xs font-medium text-sage">در انتخاب کمک می‌خواهید؟</p>
            <h2 className="font-display text-2xl font-black text-paper sm:text-3xl">همین الان با ما صحبت کنید</h2>

            <a
              href={`tel:${CONTACT.phone}`}
              dir="ltr"
              className="mt-6 inline-flex items-center gap-3 font-display text-4xl font-black text-bronze transition-opacity hover:opacity-80 sm:text-6xl"
            >
              <Phone className="h-7 w-7 sm:h-10 sm:w-10" strokeWidth={1.8} />
              {CONTACT.phoneLabel}
            </a>

            <div className="mx-auto mt-10 grid max-w-2xl gap-4 text-sm sm:grid-cols-2">
              <p className="flex items-center justify-center gap-2.5 text-paper/80">
                <MapPin className="h-4 w-4 shrink-0 text-sage" />
                <span className="break-words">{CONTACT.address}</span>
              </p>
              <p className="flex items-center justify-center gap-2.5 text-paper/80">
                <Clock className="h-4 w-4 shrink-0 text-sage" />
                {CONTACT.hours}
              </p>
            </div>

            <Link
              to="/products"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-bronze py-2 pl-2 pr-7 text-sm font-medium text-ink transition-opacity hover:opacity-90"
            >
              مشاهده محصولات
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-bronze">
                <ArrowLeft className="h-4 w-4" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;