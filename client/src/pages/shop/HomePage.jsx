import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpLeft, Crown, PawPrint, ShieldCheck, Sparkles, Truck } from "lucide-react";
import Section from "../../components/home/Section";
import BentoHero from "../../components/home/BentoHero";
import PromoSection from "../../components/home/PromoSection";
import HomeAboutTeaser from "../../components/home/HomeAboutTeaser";
import ProductCard from "../../components/common/ProductCard";
import Skeleton from "../../components/common/Skeleton";
import ErrorState from "../../components/common/ErrorState";
import {
  CarouselGrid,
  CarouselItem,
} from "../../components/common/CarouselGrid";
import useCategoryTree from "../../features/categories/useCategoryTree";
import {
  getNewProducts,
  getDiscountedProducts,
  getBestSellingProducts,
} from "../../features/products/productsApi";
import { getImageUrl } from "../../utils/imageUrl";
import { formatToman, getProductPricing } from "../../utils/price";
import { toPersianDigits } from "../../utils/authHelpers";

const ease = [0.22, 1, 0.36, 1];

// tone: رنگ آیکون (bronze یا sage)
const perks = [
  { icon: Truck, title: "ارسال سریع", text: "به سراسر کشور", tone: "bronze" },
  { icon: ShieldCheck, title: "ضمانت اصالت", text: "اصل بودن کالا تضمین می‌شود", tone: "sage" },
  { icon: Sparkles, title: "مشاوره رایگان", text: "کمک در انتخاب محصول", tone: "bronze" },
];

const TONES = {
  bronze: {
    chip: "bg-bronze/15 text-bronze ring-bronze/25",
    glow: "from-bronze/[0.12]",
  },
  sage: {
    chip: "bg-sage/15 text-sage ring-sage/25",
    glow: "from-sage/[0.12]",
  },
};

const useProductList = (fetcher, errorMessage) => {
  const [state, setState] = useState({
    products: [],
    loading: true,
    error: null,
  });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setState((s) => ({ ...s, loading: true, error: null }));

    fetcher()
      .then(
        (res) =>
          active &&
          setState({ products: res.data.data, loading: false, error: null }),
      )
      .catch(
        () =>
          active &&
          setState({ products: [], loading: false, error: errorMessage }),
      );

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const retry = useCallback(() => setReloadKey((k) => k + 1), []);

  return { ...state, retry };
};

// کارت‌های مزایا: موبایل = اسکرول افقی با snap، تبلت و بالاتر = سه ستون
const perksContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const perkItem = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const PerksRow = () => {
  const reduce = useReducedMotion();

  return (
    <section aria-label="مزایای خرید" className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-8 lg:px-8">
      {/* همیشه سه ستون و بدون اسکرول؛ موبایل: کاشی کوچک (آیکون + تیتر)، از sm: آیکون کنار تیتر و توضیح */}
      <motion.ul
        variants={perksContainer}
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-3 gap-2 sm:gap-4"
      >
        {perks.map(({ icon: Icon, title, text, tone }) => (
          <motion.li
            key={title}
            variants={perkItem}
            className={`group relative flex min-w-0 flex-col items-center gap-1.5 overflow-hidden rounded-xl border border-line bg-gradient-to-br ${TONES[tone].glow} to-card px-1.5 py-2.5 text-center transition-colors duration-300 hover:border-bronze/50 sm:flex-row sm:gap-3.5 sm:rounded-2xl sm:p-4 sm:text-start lg:gap-4 lg:p-5`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ring-1 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 sm:h-11 sm:w-11 sm:rounded-xl lg:h-12 lg:w-12 ${TONES[tone].chip}`}
            >
              <Icon className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" strokeWidth={1.6} />
            </span>

            <div className="min-w-0">
              <p className="font-display text-[11px] font-bold leading-4 text-paper sm:text-sm lg:text-base">{title}</p>
              <p className="mt-0.5 hidden text-xs leading-5 text-muted sm:block">{text}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
};

const CategoryTile = ({ cat }) => {
  const image = getImageUrl(cat.image);

  return (
    <Link
      to={`/products?category=${cat._id}`}
      className="group relative block aspect-square overflow-hidden rounded-2xl border border-line bg-well transition-colors duration-300 hover:border-bronze/50"
    >
      {image ? (
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-bronze/15 via-well to-sage/10 text-paper/10">
          <PawPrint className="h-16 w-16" strokeWidth={1} />
        </span>
      )}

      <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />

      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-4">
        <span className="text-sm font-medium text-paper sm:text-base">{cat.name}</span>
        <span
          aria-hidden
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-paper/10 text-paper backdrop-blur transition-colors duration-300 group-hover:bg-bronze group-hover:text-ink sm:h-8 sm:w-8"
        >
          <ArrowUpLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </span>
      </span>
    </Link>
  );
};

// حالت‌های بارگذاری، خطا و خالی بودن لیست محصولات (برای جلوگیری از تکرار کد)
const ProductSection = ({ state, emptyText, ...sectionProps }) => (
  <Section {...sectionProps}>
    {state.loading ? (
      <CarouselGrid>
        {Array.from({ length: 4 }).map((_, i) => (
          <CarouselItem key={i} wide>
            <Skeleton className="aspect-[3/4.2]" />
          </CarouselItem>
        ))}
      </CarouselGrid>
    ) : state.error ? (
      <ErrorState message={state.error} onRetry={state.retry} />
    ) : state.products.length === 0 ? (
      <p className="px-4 text-sm text-muted lg:px-0">{emptyText}</p>
    ) : (
      <CarouselGrid>
        {state.products.slice(0, 8).map((p) => (
          <CarouselItem key={p._id} wide>
            <ProductCard product={p} />
          </CarouselItem>
        ))}
      </CarouselGrid>
    )}
  </Section>
);

// ---------- پرفروش‌ها: «سکو» ----------
// نفر اول یه کارت بزرگ و تصویری، بقیه ردیف‌های فشرده با شماره‌ی درشت (بدون اسکرول افقی)
const PriceLine = ({ product, large = false }) => {
  const { basePrice, finalPrice, hasDiscount, discountPercent } = getProductPricing(product);

  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span className={`font-bold text-bronze ${large ? "text-lg sm:text-xl" : "text-sm sm:text-base"}`}>
        {formatToman(finalPrice)}
      </span>
      {hasDiscount && (
        <>
          <span className="text-[11px] text-muted line-through sm:text-xs">{formatToman(basePrice)}</span>
          <span className="rounded-full bg-bronze/15 px-1.5 text-[11px] font-bold leading-5 text-bronze">
            {toPersianDigits(discountPercent)}٪
          </span>
        </>
      )}
    </div>
  );
};

const ChampionCard = ({ product }) => {
  const image = getImageUrl(product.images?.[0]);

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group relative flex aspect-[4/3] min-w-0 flex-col justify-end overflow-hidden rounded-3xl border border-bronze/40 bg-well shadow-lg shadow-black/20 transition-colors duration-300 hover:border-bronze focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/50 sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[26rem]"
    >
      {image ? (
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-bronze/15 via-well to-sage/10 text-paper/10">
          <PawPrint className="h-24 w-24" strokeWidth={1} />
        </span>
      )}
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/5" />

      {/* عدد ۱ درشت و کم‌رنگ، پشت محتوا */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-4 end-4 select-none font-display text-[8rem] font-black leading-none text-bronze/25 sm:text-[10rem]"
      >
        {toPersianDigits(1)}
      </span>

      <span className="absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-bronze px-3 py-1 text-xs font-bold text-ink shadow sm:start-4 sm:top-4">
        <Crown className="h-3.5 w-3.5" strokeWidth={2.2} />
        پرفروش‌ترین
      </span>

      <div className="relative flex items-end justify-between gap-3 p-4 sm:p-6">
        <div className="min-w-0">
          {product.brand?.name && <p className="mb-1 truncate text-xs text-sage">{product.brand.name}</p>}
          <h3 className="line-clamp-2 font-display text-base font-bold leading-7 text-paper sm:text-xl">{product.name}</h3>
          <div className="mt-2">
            <PriceLine product={product} large />
          </div>
        </div>
        <span
          aria-hidden
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-paper/10 text-paper backdrop-blur transition-colors duration-300 group-hover:bg-bronze group-hover:text-ink sm:h-12 sm:w-12"
        >
          <ArrowUpLeft className="h-5 w-5" />
        </span>
      </div>
    </Link>
  );
};

const RankRow = ({ product, rank }) => {
  const image = getImageUrl(product.images?.[0]);

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group flex min-w-0 items-center gap-3 rounded-2xl border border-line bg-card/70 p-2.5 backdrop-blur transition-colors duration-300 hover:border-bronze/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40 sm:gap-4 sm:p-3"
    >
      <span
        aria-hidden
        className="w-7 shrink-0 text-center font-display text-3xl font-black leading-none text-bronze/60 sm:w-9 sm:text-4xl"
      >
        {toPersianDigits(rank)}
      </span>

      <span className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-well sm:h-20 sm:w-20">
        {image ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-sage/60">
            <PawPrint className="h-6 w-6" strokeWidth={1.3} />
          </span>
        )}
      </span>

      <span className="min-w-0 flex-1">
        {product.brand?.name && <span className="block truncate text-[11px] text-sage sm:text-xs">{product.brand.name}</span>}
        <span className="line-clamp-2 block text-[13px] font-medium leading-5 text-paper sm:text-sm sm:leading-6">
          {product.name}
        </span>
        <span className="mt-1 block">
          <PriceLine product={product} />
        </span>
      </span>
    </Link>
  );
};

const BestSellersBand = ({ state }) => {
  const [first, ...rest] = state.products;

  return (
    <section
      aria-label="پرفروش‌ترین‌ها"
      className="relative overflow-hidden border-y border-line bg-gradient-to-b from-ink via-card to-ink"
    >
      <div aria-hidden className="pointer-events-none absolute -right-24 top-6 h-72 w-72 rounded-full bg-bronze/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-6 h-72 w-72 rounded-full bg-sage/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <div className="min-w-0">
            <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-bronze">
              <Crown className="h-3.5 w-3.5" strokeWidth={2} />
              انتخاب مشتریان
            </p>
            <h2 className="font-display text-xl font-bold text-paper sm:text-2xl lg:text-3xl">پرفروش‌ترین‌ها</h2>
            <p className="mt-1.5 text-sm text-muted">محبوب‌ترین انتخاب‌های مشتریان ما</p>
          </div>
          <Link to="/products" className="shrink-0 text-sm text-muted transition-colors hover:text-bronze">
            مشاهده همه
          </Link>
        </div>

        {state.loading ? (
          <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
            <Skeleton className="aspect-[4/3] rounded-3xl lg:col-span-5 lg:aspect-auto lg:min-h-[26rem]" />
            <div className="flex flex-col gap-2.5 lg:col-span-7">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-24 rounded-2xl" />
              ))}
            </div>
          </div>
        ) : state.error ? (
          <ErrorState message={state.error} onRetry={state.retry} />
        ) : !first ? (
          <p className="text-sm text-muted">هنوز آمار فروشی ثبت نشده است.</p>
        ) : (
          <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-5">
              <ChampionCard product={first} />
            </div>
            {rest.length > 0 && (
              <ol className="flex min-w-0 flex-col gap-2.5 lg:col-span-7 lg:justify-between">
                {rest.slice(0, 5).map((p, i) => (
                  <li key={p._id} className="min-w-0">
                    <RankRow product={p} rank={i + 2} />
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

const HomePage = () => {
  const {
    categories,
    loading: categoriesLoading,
    error: categoriesError,
    retry: retryCategories,
  } = useCategoryTree();
  const newState = useProductList(
    getNewProducts,
    "دریافت محصولات جدید با خطا مواجه شد",
  );
  const discountedState = useProductList(
    getDiscountedProducts,
    "دریافت تخفیف‌ها با خطا مواجه شد",
  );
  const bestState = useProductList(
    getBestSellingProducts,
    "دریافت پرفروش‌ترین‌ها با خطا مواجه شد",
  );

  return (
    <div>
      <BentoHero />
      <PerksRow />

      {/* دسته‌های پیشنهادی */}
      <Section title="دسته‌بندی‌ها" bannerKey="categories" viewAllTo="/categories">
        {categoriesLoading ? (
          <CarouselGrid>
            {Array.from({ length: 4 }).map((_, i) => (
              <CarouselItem key={i}>
                <Skeleton className="aspect-square rounded-2xl" />
              </CarouselItem>
            ))}
          </CarouselGrid>
        ) : categoriesError ? (
          <ErrorState message={categoriesError} onRetry={retryCategories} />
        ) : categories.length === 0 ? (
          <p className="px-4 text-sm text-muted lg:px-0">
            هنوز دسته‌بندی‌ای ثبت نشده است.
          </p>
        ) : (
          <CarouselGrid>
            {categories.slice(0, 8).map((cat) => (
              <CarouselItem key={cat._id}>
                <CategoryTile cat={cat} />
              </CarouselItem>
            ))}
          </CarouselGrid>
        )}
      </Section>

      {/* محصولات جدید */}
      <ProductSection
        state={newState}
        emptyText="در حال حاضر محصول جدیدی ثبت نشده است."
        bannerKey="latest"
        title="جدیدترین محصولات"
        subtitle="تازه‌ترین‌ها برای عزیزانتان"
        viewAllTo="/products"
      />

      {/* پرفروش‌ترین‌ها: نوار رنگی تمام‌عرض با رتبه‌ی هر محصول */}
      <BestSellersBand state={bestState} />

      {/* بنر میان‌صفحه: وسط صفحه، نه آخرش */}
      <PromoSection />

      {/* تخفیف‌دارها */}
      <ProductSection
        state={discountedState}
        emptyText="در حال حاضر تخفیف فعالی وجود ندارد."
        bannerKey="discounts"
        title="تخفیف‌های ویژه"
        subtitle="پیشنهادهای محدود"
        viewAllTo="/discounts"
      />

      <HomeAboutTeaser />
    </div>
  );
};

export default HomePage;