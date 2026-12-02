"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Leaf,
  MapPin,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Tag,
  Truck,
  Zap,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { INITIAL_COUPONS } from "@/data/store";
import ProductCard from "@/components/product/ProductCard";
import CategoryIcon from "@/components/ui/CategoryIcon";
import Button from "@/components/ui/Button";
import {
  EASE_SMOOTH,
  fadeInUp,
  floatSine,
  scrollViewport,
  staggerContainer,
} from "@/lib/animations";

const HERO_SLIDES = [
  {
    id: "slide-1",
    badge: "30-min neighborhood delivery",
    headline: "Fresh groceries in 30 minutes",
    subline:
      "Hand-picked veggies, morning A2 milk, and warm sourdough from your local market.",
    cta: "Shop fresh picks",
    href: "/products",
    gradient: "from-[#E8F7EE] via-[#F4FBF6] to-[#FFFFFF]",
    image: "/images/illustrations/hero-basket.svg",
  },
  {
    id: "slide-2",
    badge: "Morning harvest special",
    headline: "Sweet Ratnagiri mangoes are here",
    subline:
      "Naturally ripened, cushioned in eco-packs, and delivered chilled to your door.",
    cta: "Explore fruits",
    href: "/category/seasonal-fruits",
    gradient: "from-[#FFF1E6] via-[#FFF8F2] to-[#FFFFFF]",
    image: "/images/products/mango.svg",
  },
  {
    id: "slide-3",
    badge: "Flat ₹50 off first basket",
    headline: "Warm bakery & farm dairy daily",
    subline:
      "Baked at 5 AM and chilled at the farm gate. Use code FRESH50 at checkout.",
    cta: "Browse dairy & bread",
    href: "/category/dairy-eggs",
    gradient: "from-[#EEF6FF] via-[#F6FAFF] to-[#FFFFFF]",
    image: "/images/products/milk.svg",
  },
];

const TRUST_TILES = [
  {
    icon: Leaf,
    title: "Farm-Fresh Quality",
    desc: "Sourced every morning from trusted local farms",
    bg: "bg-[#E8F7EE]",
    color: "text-[#22A559]",
  },
  {
    icon: Zap,
    title: "30-Min Delivery",
    desc: "Quick neighborhood riders on electric scooters",
    bg: "bg-[#FFF1E6]",
    color: "text-[#FF8A3D]",
  },
  {
    icon: RotateCcw,
    title: "No-Questions Returns",
    desc: "Instant replacement at your doorstep if anything is off",
    bg: "bg-[#EEF6FF]",
    color: "text-[#2563EB]",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Hygienic",
    desc: "Temperature-controlled crates and sealed eco bags",
    bg: "bg-[#FFF8DF]",
    color: "text-[#C58A00]",
  },
];

export default function HomePage() {
  const {
    categories,
    products,
    orders,
    user,
    selectedPincode,
    pincodeStatus,
    checkPincode,
    applyCoupon,
    showToast,
  } = useStore();

  const [pinInput, setPinInput] = useState(selectedPincode || "160055");
  const [slideIdx, setSlideIdx] = useState(0);
  const [countdown, setCountdown] = useState(14265); // ~3h 57m
  const bestRowRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setCountdown((s) => (s > 0 ? s - 1 : 14400));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const hours = String(Math.floor(countdown / 3600)).padStart(2, "0");
  const mins = String(Math.floor((countdown % 3600) / 60)).padStart(2, "0");
  const secs = String(countdown % 60).padStart(2, "0");

  const activeProducts = products.filter((p) => p.isActive !== false);
  const bestSellers = activeProducts.filter((p) => p.isBestSeller);
  const freshArrivals = activeProducts.filter((p) => p.isFreshArrival).slice(0, 8);
  const dealsOfDay = activeProducts.filter((p) => p.isDealOfDay);

  // Buy again items from previous orders when logged in
  const buyAgainIds = Array.from(
    new Set(orders.flatMap((o) => o.items.map((i) => i.productId)))
  ).slice(0, 5);
  const buyAgainProducts = activeProducts.filter((p) =>
    buyAgainIds.includes(p.id)
  );

  const currentSlide = HERO_SLIDES[slideIdx];
  const headlineWords = currentSlide.headline.split(" ");

  const scrollRow = (dir) => {
    if (!bestRowRef.current) return;
    bestRowRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-4 pb-10 space-y-12 md:space-y-16">
      {/* 1. Pincode Delivery Strip */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_SMOOTH }}
        className="rounded-[24px] bg-[#E8F7EE] border border-[#CFEAD9] px-4 py-3 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2.5 text-sm font-medium text-[#1F2D26]">
          <span className="w-8 h-8 rounded-full bg-white text-[#22A559] flex items-center justify-center shrink-0 shadow-xs">
            <MapPin className="w-4 h-4" />
          </span>
          <AnimatePresence mode="wait">
            {pincodeStatus.valid ? (
              <motion.span
                key={`valid-${pincodeStatus.code}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-sm font-semibold text-[#1B8A4A]"
              >
                Great! We deliver to {pincodeStatus.code} ({pincodeStatus.area}) 🎉
              </motion.span>
            ) : (
              <motion.span
                key="check"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm font-medium text-[#E5484D]"
              >
                {pincodeStatus.error || "Check delivery in your area"}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            checkPincode(pinInput);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ""))}
            placeholder="Pincode (160055)"
            aria-label="Enter delivery pincode"
            className="h-10 w-36 sm:w-44 px-3.5 rounded-full bg-white border border-[#CFEAD9] text-xs font-medium text-ink focus:outline-none focus:border-primary-btn focus:ring-2 focus:ring-primary/25"
          />
          <Button type="submit" size="sm">
            Check
          </Button>
        </form>
      </motion.section>

      {/* 2. Hero Banner Carousel */}
      <section aria-label="Featured offers" className="relative">
        <div
          className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br ${currentSlide.gradient} border border-line shadow-card`}
        >
          {/* Decorative subtle background orbs */}
          <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary/8 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 left-10 w-56 h-56 rounded-full bg-accent/10 blur-2xl" />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 px-6 py-8 sm:px-10 sm:py-12 lg:py-14">
            <div className="lg:col-span-7 space-y-5 relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-line px-3.5 py-1.5 text-xs font-semibold text-primary-dark shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-accent-btn" />
                {currentSlide.badge}
              </span>

              <AnimatePresence mode="wait" initial={false}>
                <motion.h1
                  key={currentSlide.id}
                  initial={{ opacity: 0.7, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                  className="font-heading text-[32px] sm:text-[44px] lg:text-[56px] font-bold text-ink leading-[1.08] tracking-tight"
                >
                  {headlineWords.map((word, idx) => (
                    <span
                      key={`${currentSlide.id}-${idx}`}
                      className="inline-block mr-[0.26em]"
                    >
                      {word}
                    </span>
                  ))}
                </motion.h1>
              </AnimatePresence>

              <p className="text-[15px] sm:text-base text-[#5B6B63] max-w-xl leading-relaxed">
                {currentSlide.subline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href={currentSlide.href}>
                  <Button variant="accent" size="lg" shine>
                    <span>{currentSlide.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/products">
                  <Button variant="soft" size="lg">
                    Browse all items
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center relative">
              <motion.div
                key={currentSlide.image}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: EASE_SMOOTH }}
              >
                <motion.div variants={floatSine} animate="animate">
                  <Image
                    src={currentSlide.image}
                    alt={currentSlide.headline}
                    width={360}
                    height={300}
                    priority
                    className="w-[240px] sm:w-[300px] lg:w-[350px] h-auto object-contain drop-shadow-[0_18px_28px_rgba(34,165,89,0.14)]"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Stretching Dots + Slide Controls */}
          <div className="px-6 sm:px-10 pb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => {
                const active = idx === slideIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      active
                        ? "w-7 bg-[#22A559]"
                        : "w-2 bg-[#CFEAD9] hover:bg-[#9FD7B6]"
                    }`}
                  />
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() =>
                  setSlideIdx(
                    (i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                className="w-9 h-9 rounded-full bg-white/90 border border-[#E5EDE8] flex items-center justify-center text-[#1F2D26] hover:bg-[#E8F7EE] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length)}
                className="w-9 h-9 rounded-full bg-white/90 border border-[#E5EDE8] flex items-center justify-center text-[#1F2D26] hover:bg-[#E8F7EE] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Category Grid */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-heading text-[20px] md:text-[28px] font-bold text-ink">
              Shop by category
            </h2>
            <p className="text-sm text-muted">
              Everything from crisp farm produce to daily pantry staples
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-primary-btn hover:text-primary-dark inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>See all</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          className="grid grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-4"
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.id}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.96 }}
              className="h-full"
            >
              <Link
                href={`/category/${cat.slug}`}
                className="group h-full flex flex-col items-center justify-start text-center gap-2 p-2.5 sm:p-3 rounded-[22px] bg-card border border-line/70 shadow-card hover:shadow-card-hover transition-shadow"
              >
                <span
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-108"
                  style={{ backgroundColor: cat.tint, color: cat.accent }}
                >
                  <CategoryIcon name={cat.icon} className="w-5 h-5 sm:w-6 sm:h-6" />
                </span>
                <span className="text-xs font-semibold text-ink leading-tight">
                  <span className="sm:hidden">{cat.shortName || cat.name}</span>
                  <span className="hidden sm:inline">{cat.name}</span>
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. Offer Strip (Coupon Cards) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4 text-[#FF8A3D]" />
          <h2 className="font-heading text-lg md:text-xl font-bold text-[#1F2D26]">
            Morning Market Coupons
          </h2>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-1">
          {INITIAL_COUPONS.map((coupon) => (
            <motion.button
              key={coupon.code}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                const res = applyCoupon(coupon.code);
                if (!res.ok && typeof navigator !== "undefined" && navigator.clipboard) {
                  navigator.clipboard.writeText(coupon.code).catch(() => {});
                  showToast({
                    message: `Copied ${coupon.code} · ${coupon.subtitle}`,
                    type: "info",
                  });
                }
              }}
              className="shrink-0 min-w-[250px] sm:min-w-[280px] text-left rounded-[22px] bg-[#FFF1E6] border-2 border-dashed border-[#FFB888] px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#FFE8D6] transition-colors cursor-pointer"
            >
              <div>
                <p className="font-heading text-base font-bold text-[#1F2D26]">
                  {coupon.title}
                </p>
                <p className="text-xs text-[#5B6B63] mt-0.5">{coupon.subtitle}</p>
              </div>
              <span className="rounded-full bg-white text-[#D96014] px-3 py-1.5 text-xs font-bold border border-[#FFD1B0] shadow-xs">
                Use {coupon.code}
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 5. Best Sellers Row */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-[20px] md:text-[28px] font-bold text-[#1F2D26]">
              Neighborhood Best Sellers
            </h2>
            <p className="text-sm text-[#5B6B63]">
              Most-loved picks reordered every week
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Scroll left"
                onClick={() => scrollRow(-1)}
                className="w-9 h-9 rounded-full bg-white border border-[#E5EDE8] flex items-center justify-center text-[#1F2D26] hover:bg-[#E8F7EE] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll right"
                onClick={() => scrollRow(1)}
                className="w-9 h-9 rounded-full bg-white border border-[#E5EDE8] flex items-center justify-center text-[#1F2D26] hover:bg-[#E8F7EE] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-primary-btn hover:text-primary-dark inline-flex items-center gap-1 ml-2 whitespace-nowrap shrink-0"
            >
              <span>See all</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div
          ref={bestRowRef}
          className="flex md:grid md:grid-cols-5 gap-3 sm:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2"
        >
          {bestSellers.slice(0, 5).map((product, i) => (
            <div key={product.id} className="snap-start shrink-0 w-[176px] sm:w-[205px] md:w-auto">
              <ProductCard product={product} index={i} />
            </div>
          ))}
        </div>
      </section>

      {/* 6. Deals of the Day (Peach section with live countdown) */}
      <section className="rounded-[28px] bg-gradient-to-br from-[#FFF1E6] via-[#FFF6EE] to-[#FFFFFF] border border-[#FFE0C8] p-5 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#D96014] border border-[#FFD6B8]">
              <Sparkles className="w-3.5 h-3.5 text-[#FF8A3D]" />
              Deals of the Day
            </span>
            <h2 className="font-heading text-[22px] md:text-[28px] font-bold text-[#1F2D26] mt-2">
              Fresh harvest price drops
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 border border-[#FFD6B8] shadow-xs self-start">
            <Clock className="w-4 h-4 text-[#FF8A3D]" />
            <span className="text-xs font-semibold text-[#5B6B63]">Ends in</span>
            <span className="font-heading text-sm font-bold text-[#1F2D26] tabular-nums">
              {hours}:{mins}:{secs}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {dealsOfDay.slice(0, 5).map((product, i) => (
            <div key={product.id} className={i === 4 ? "hidden xl:block" : ""}>
              <ProductCard product={product} index={i} />
            </div>
          ))}
        </div>
      </section>

      {/* 7. Fresh Arrivals Grid */}
      <section className="space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-heading text-[20px] md:text-[28px] font-bold text-[#1F2D26]">
              Fresh Arrivals
            </h2>
            <p className="text-sm text-[#5B6B63]">
              Just unpacked from morning farm crates
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-primary-btn hover:text-primary-dark inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>See all</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {freshArrivals.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* 8. Buy Again (Logged in only) */}
      {user && buyAgainProducts.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading text-[20px] md:text-[26px] font-bold text-[#1F2D26]">
                Buy Again, {user.name.split(" ")[0]}
              </h2>
              <p className="text-sm text-[#5B6B63]">
                One-tap restock from your recent orders
              </p>
            </div>
            <Link
              href="/orders"
              className="text-sm font-semibold text-[#22A559] hover:text-[#1B8A4A]"
            >
              Order history →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {buyAgainProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* 9. Why FreshCart (4 trust tiles) */}
      <section className="space-y-5">
        <h2 className="font-heading text-[20px] md:text-[28px] font-bold text-[#1F2D26] text-center">
          Why neighbors choose FreshCart
        </h2>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {TRUST_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <motion.div
                key={tile.title}
                variants={fadeInUp}
                whileHover={{ y: -3 }}
                className="bg-white rounded-[24px] p-5 border border-[#E5EDE8]/80 shadow-card flex flex-col gap-3"
              >
                <span
                  className={`w-12 h-12 rounded-2xl ${tile.bg} ${tile.color} flex items-center justify-center`}
                >
                  <Icon className="w-6 h-6" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-[#1F2D26]">
                    {tile.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B6B63] mt-1 leading-relaxed">
                    {tile.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* 10. WhatsApp Order / Neighborhood Promo Banner */}
      <section className="rounded-[28px] bg-[#E8F7EE] border border-[#CFEAD9] p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#1B8A4A] px-3 py-1 text-xs font-bold">
            <Truck className="w-3.5 h-3.5 text-[#22A559]" />
            Quick WhatsApp Basket
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2D26]">
            Prefer sending your grocery list on WhatsApp?
          </h2>
          <p className="text-sm text-[#5B6B63] max-w-xl">
            Send a quick photo or message of your kitchen list and our neighborhood store team will pack and dispatch it in 30 minutes.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="https://wa.me/919876500100"
            target="_blank"
            rel="noreferrer"
          >
            <Button size="lg">
              <MessageCircle className="w-4 h-4" />
              <span>Order via WhatsApp</span>
            </Button>
          </a>
          <Link href="/orders/FC-8421">
            <Button variant="outline" size="lg">
              Track live order
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
