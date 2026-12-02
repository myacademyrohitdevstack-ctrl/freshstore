"use client";

import { use, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Heart,
  Leaf,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Star,
  Zap,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/product/ProductCard";
import Button from "@/components/ui/Button";
import { EASE_SMOOTH, SPRING_TAP } from "@/lib/animations";

export default function ProductDetailPage({ params }) {
  const { slug } = use(params);
  const router = useRouter();
  const {
    products,
    wishlist,
    toggleWishlist,
    getItemQty,
    addToCart,
    updateCartQty,
    setIsCartOpen,
    cartSummary,
  } = useStore();

  const product = products.find((p) => p.slug === slug) || products[0];
  const [unitIndex, setUnitIndex] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [descOpen, setDescOpen] = useState(true);
  const [infoTab, setInfoTab] = useState("nutrition");

  const units = product.units || [{ label: "1 pack", price: 99, mrp: 120 }];
  const currentUnit = units[unitIndex] || units[0];
  const discountPct =
    currentUnit.mrp > currentUnit.price
      ? Math.round(((currentUnit.mrp - currentUnit.price) / currentUnit.mrp) * 100)
      : 0;
  const qty = getItemQty(product.id, unitIndex);
  const isWishlisted = wishlist.includes(product.id);

  const sameCat = products.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id && p.isActive !== false
  );
  const fallbackOthers = products.filter(
    (p) => p.categorySlug !== product.categorySlug && p.id !== product.id && p.isActive !== false
  );
  const similarProducts = [...sameCat, ...fallbackOthers].slice(0, 5);

  // Gallery views (angle variations using clean background frames)
  const galleryFrames = [
    { label: "Front view", bg: "bg-[#E8F7EE]/70" },
    { label: "Fresh pack", bg: "bg-[#FFF1E6]/70" },
    { label: "Farm close-up", bg: "bg-[#EEF6FF]/70" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-0 md:px-4 lg:px-8 pb-28 md:pb-12 md:pt-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Left: Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div
            className={`relative rounded-b-[32px] md:rounded-[28px] ${galleryFrames[activeSlide].bg} border border-[#E5EDE8] overflow-hidden p-8 sm:p-12 flex items-center justify-center aspect-square max-h-[460px] w-full transition-colors`}
          >
            {/* Mobile floating back & heart */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
              <button
                type="button"
                aria-label="Go back"
                onClick={() => router.back()}
                className="w-10 h-10 rounded-full bg-white/85 backdrop-blur-md border border-[#E5EDE8] flex items-center justify-center text-[#1F2D26] shadow-xs cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.85 }}
                aria-label="Toggle wishlist"
                onClick={() => toggleWishlist(product.id)}
                className="w-10 h-10 rounded-full bg-white/85 backdrop-blur-md border border-[#E5EDE8] flex items-center justify-center text-[#5B6B63] shadow-xs cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isWishlisted ? "fill-[#E5484D] text-[#E5484D]" : ""
                  }`}
                />
              </motion.button>
            </div>

            <motion.div
              key={`${product.id}-${activeSlide}`}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: EASE_SMOOTH }}
              whileHover={{ scale: 1.07 }}
              className="w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center"
            >
              <Image
                src={product.image}
                alt={product.name}
                width={280}
                height={280}
                priority
                className="w-full h-full object-contain drop-shadow-md"
              />
            </motion.div>

            {/* Dots indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {galleryFrames.map((f, idx) => (
                <button
                  key={f.label}
                  type="button"
                  aria-label={f.label}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeSlide
                      ? "w-6 bg-[#22A559]"
                      : "w-2 bg-white/90"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Desktop thumbnail strip */}
          <div className="hidden md:flex items-center gap-3">
            {galleryFrames.map((f, idx) => (
              <button
                key={f.label}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`w-20 h-20 rounded-2xl ${f.bg} border-2 p-2 flex items-center justify-center transition-all cursor-pointer ${
                  idx === activeSlide
                    ? "border-[#22A559] scale-105"
                    : "border-[#E5EDE8] opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={product.image}
                  alt={f.label}
                  width={56}
                  height={56}
                  className="object-contain"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info sheet (overlaps image slightly on mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_SMOOTH }}
          className="lg:col-span-6 -mt-6 md:mt-0 relative z-10 bg-white rounded-t-[28px] md:rounded-[28px] border border-[#E5EDE8] p-5 sm:p-8 shadow-card space-y-6 lg:sticky lg:top-28"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="rounded-full bg-[#E8F7EE] text-[#1B8A4A] text-xs font-semibold px-3 py-1">
                {product.brand}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF8DF] text-[#9A6E00] text-xs font-semibold px-3 py-1">
                <Star className="w-3.5 h-3.5 fill-[#FFC83D] text-[#FFC83D]" />
                {product.rating} ({product.reviewCount} reviews)
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1E6] text-[#D96014] text-xs font-semibold px-3 py-1">
                <Zap className="w-3.5 h-3.5" />
                Delivery in 30 mins
              </span>
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2D26]">
              {product.name}
            </h1>
          </div>

          {/* Unit selector chips */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#5B6B63] uppercase tracking-wide">
              Select Pack Size
            </p>
            <div className="flex flex-wrap gap-2.5">
              {units.map((u, idx) => {
                const active = idx === unitIndex;
                return (
                  <button
                    key={u.label}
                    type="button"
                    onClick={() => setUnitIndex(idx)}
                    className={`relative px-4 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer ${
                      active
                        ? "border-[#22A559] text-white"
                        : "border-[#E5EDE8] bg-[#FAFAF5] text-[#1F2D26] hover:border-[#22A559]/50"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="detail-unit-pill"
                        transition={SPRING_TAP}
                        className="absolute inset-0 rounded-full bg-[#22A559]"
                      />
                    )}
                    <span className="relative z-10">
                      {u.label} · ₹{u.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price block */}
          <div className="flex items-center gap-3 pb-2 border-b border-[#E5EDE8]">
            <span className="font-heading text-3xl font-bold text-[#1F2D26]">
              ₹{currentUnit.price}
            </span>
            {currentUnit.mrp > currentUnit.price && (
              <span className="text-base text-[#5B6B63] line-through">
                ₹{currentUnit.mrp}
              </span>
            )}
            {discountPct > 0 && (
              <span className="rounded-full bg-[#FF8A3D] text-white text-xs font-bold px-2.5 py-1">
                {discountPct}% OFF
              </span>
            )}
          </div>

          {/* Desktop Add / Stepper */}
          <div className="hidden md:flex items-center gap-3">
            {qty === 0 ? (
              <Button
                size="lg"
                className="flex-1"
                disabled={!product.inStock}
                onClick={() => addToCart(product.id, unitIndex, 1)}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {product.inStock ? "Add to cart" : "Out of stock"}
                </span>
              </Button>
            ) : (
              <div className="flex-1 flex items-center gap-3">
                <div className="h-12 flex-1 rounded-full bg-[#22A559] text-white flex items-center justify-between px-3 shadow-card">
                  <button
                    type="button"
                    onClick={() => updateCartQty(product.id, unitIndex, -1)}
                    className="w-9 h-9 rounded-full hover:bg-[#1B8A4A] flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-heading text-base font-bold">
                    {qty} in basket
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(product.id, unitIndex, 1, null, true)}
                    className="w-9 h-9 rounded-full hover:bg-[#1B8A4A] flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <Button variant="accent" size="lg" onClick={() => setIsCartOpen(true)}>
                  View cart
                </Button>
              </div>
            )}
          </div>

          {/* Highlights icon row */}
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { icon: Leaf, label: "Farm Fresh" },
              { icon: CheckCircle2, label: "Quality Checked" },
              { icon: RotateCcw, label: "Easy Return" },
            ].map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.label}
                  className="rounded-2xl bg-[#FAFAF5] border border-[#E5EDE8] p-3 flex flex-col items-center text-center gap-1.5"
                >
                  <Icon className="w-4 h-4 text-[#22A559]" />
                  <span className="text-xs font-semibold text-[#1F2D26]">
                    {h.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Expandable description accordion */}
          <div className="rounded-2xl border border-[#E5EDE8] overflow-hidden">
            <button
              type="button"
              onClick={() => setDescOpen((v) => !v)}
              className="w-full px-4 py-3.5 bg-[#FAFAF5] flex items-center justify-between text-sm font-bold text-[#1F2D26] cursor-pointer"
            >
              <span>About this product</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  descOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {descOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden px-4 py-3 text-sm text-[#5B6B63] leading-relaxed"
                >
                  {product.description}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Nutrition & Storage sliding tabs */}
          <div className="space-y-3">
            <div className="inline-flex p-1 rounded-full bg-[#F3F7F4] border border-[#E5EDE8]">
              {[
                { key: "nutrition", label: "Nutrition" },
                { key: "storage", label: "Storage Tips" },
              ].map((t) => {
                const active = infoTab === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setInfoTab(t.key)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                      active ? "text-[#1B8A4A]" : "text-[#5B6B63]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="prod-info-tab"
                        transition={SPRING_TAP}
                        className="absolute inset-0 rounded-full bg-white shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{t.label}</span>
                  </button>
                );
              })}
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={infoTab}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="text-sm text-[#5B6B63] bg-[#FAFAF5] rounded-2xl p-4 border border-[#E5EDE8]"
              >
                {infoTab === "nutrition" ? product.nutrition : product.storage}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section className="mt-12 px-4 md:px-0 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-[#1F2D26]">
              Similar fresh picks
            </h2>
            <Link
              href={`/category/${product.categorySlug}`}
              className="text-sm font-semibold text-[#22A559]"
            >
              View aisle →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {similarProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Mobile Sticky Bottom Bar (anchored cleanly at bottom-0 without BottomNav overlap) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-line px-4 py-3 pb-safe flex items-center justify-between gap-3 shadow-[0_-8px_24px_rgba(31,45,38,0.06)]">
        <div>
          <p className="text-xs text-muted">{currentUnit.label}</p>
          <p className="font-heading text-xl font-bold text-ink">
            ₹{currentUnit.price}
          </p>
        </div>
        {qty === 0 ? (
          <Button
            className="flex-1"
            disabled={!product.inStock}
            onClick={() => addToCart(product.id, unitIndex, 1)}
          >
            {product.inStock ? "Add to cart" : "Out of stock"}
          </Button>
        ) : (
          <div className="flex items-center gap-2 flex-1 justify-end">
            <div className="h-11 rounded-full bg-primary-btn text-white inline-flex items-center px-1.5 gap-2">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => updateCartQty(product.id, unitIndex, -1)}
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-primary-dark"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold text-sm w-4 text-center">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => addToCart(product.id, unitIndex, 1, null, true)}
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-primary-dark"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <Button variant="accent" onClick={() => setIsCartOpen(true)}>
              View cart ({cartSummary.itemCount})
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
