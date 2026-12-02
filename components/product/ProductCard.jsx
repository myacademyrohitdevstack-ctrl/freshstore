"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, ChevronDown, Heart, Minus, Plus, Star } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { EASE_SMOOTH, SPRING_TAP } from "@/lib/animations";

export default function ProductCard({ product, index = 0, compact = false }) {
  const {
    wishlist,
    toggleWishlist,
    getItemQty,
    addToCart,
    updateCartQty,
    notifyList,
    requestNotify,
  } = useStore();

  const [unitIndex, setUnitIndex] = useState(0);
  const [unitMenuOpen, setUnitMenuOpen] = useState(false);
  const imgRef = useRef(null);

  if (!product) return null;

  const units = product.units?.length
    ? product.units
    : [{ label: "1 pack", price: 99, mrp: 120 }];
  const currentUnit = units[unitIndex] || units[0];
  const discountPct =
    currentUnit.mrp > currentUnit.price
      ? Math.round(((currentUnit.mrp - currentUnit.price) / currentUnit.mrp) * 100)
      : 0;

  const qty = getItemQty(product.id, unitIndex);
  const isWishlisted = wishlist.includes(product.id);
  const isNotified = notifyList.includes(product.id);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = imgRef.current?.getBoundingClientRect() || null;
    addToCart(product.id, unitIndex, 1, rect);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.04, 0.2),
        ease: EASE_SMOOTH,
      }}
      whileHover={product.inStock ? { y: -4 } : undefined}
      className={`group relative bg-card rounded-[24px] p-3 flex flex-col justify-between shadow-card hover:shadow-card-hover transition-shadow border border-line/70 ${
        compact ? "min-w-[168px] sm:min-w-[196px]" : ""
      }`}
    >
      <div className="relative">
        {discountPct > 0 && product.inStock && (
          <span className="absolute top-1.5 left-1.5 z-10 rounded-full bg-accent-btn text-white text-xs font-bold px-2.5 py-1 shadow-xs">
            {discountPct}% OFF
          </span>
        )}
        {!product.inStock && (
          <span className="absolute top-1.5 left-1.5 z-10 rounded-full bg-[#F1F5F2] text-muted text-xs font-semibold px-2.5 py-1">
            Out of stock
          </span>
        )}

        <motion.button
          type="button"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          whileTap={{ scale: 0.84 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-0.5 right-0.5 z-10 w-11 h-11 rounded-full bg-white/85 backdrop-blur-sm border border-line/80 flex items-center justify-center text-muted hover:text-danger transition-colors cursor-pointer"
        >
          <motion.span
            key={isWishlisted ? "liked" : "unliked"}
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            transition={SPRING_TAP}
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? "fill-danger text-danger" : ""
              }`}
              strokeWidth={1.8}
            />
          </motion.span>
        </motion.button>

        <Link
          href={`/product/${product.slug}`}
          className="relative w-full aspect-square rounded-[20px] bg-[#F7FBF8] overflow-hidden flex items-center justify-center p-3"
        >
          <div className="absolute w-28 h-28 rounded-full bg-primary-soft transition-transform duration-300 group-hover:scale-110" />
          <div
            ref={imgRef}
            className={`relative z-[1] w-full h-full flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.06] ${
              !product.inStock ? "grayscale opacity-65" : ""
            }`}
          >
            <Image
              src={product.image}
              alt={product.name}
              width={156}
              height={156}
              className="w-full h-full object-contain"
            />
          </div>
        </Link>
      </div>

      <div className="mt-2.5 flex-1 flex flex-col justify-between gap-2">
        <div>
          <div className="flex items-center gap-1 text-xs font-medium text-muted mb-0.5">
            <Star className="w-3.5 h-3.5 fill-sun text-sun" />
            <span className="text-ink font-semibold">{product.rating}</span>
            <span>({product.reviewCount})</span>
          </div>

          <Link
            href={`/product/${product.slug}`}
            className="block text-[14px] sm:text-[15px] font-medium text-ink leading-snug line-clamp-2 hover:text-primary-btn transition-colors min-h-[40px]"
          >
            {product.name}
          </Link>

          <div className="relative mt-1.5 inline-block">
            {units.length > 1 ? (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setUnitMenuOpen((v) => !v);
                }}
                className="inline-flex items-center gap-1 rounded-full bg-[#F3F7F4] hover:bg-primary-soft text-muted text-xs font-medium px-2.5 py-1.5 transition-colors cursor-pointer"
              >
                <span>{currentUnit.label}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
            ) : (
              <span className="inline-flex items-center rounded-full bg-[#F3F7F4] text-muted text-xs font-medium px-2.5 py-1.5">
                {currentUnit.label}
              </span>
            )}

            <AnimatePresence>
              {unitMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full mt-1 z-20 min-w-[144px] bg-card rounded-2xl shadow-card-hover border border-line p-1"
                >
                  {units.map((u, idx) => (
                    <button
                      key={u.label}
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setUnitIndex(idx);
                        setUnitMenuOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center justify-between gap-2 cursor-pointer ${
                        idx === unitIndex
                          ? "bg-primary-soft text-primary-dark font-semibold"
                          : "text-ink hover:bg-bg"
                      }`}
                    >
                      <span>{u.label}</span>
                      <span>₹{u.price}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-col leading-tight">
            <span className="font-heading text-base font-bold text-ink">
              ₹{currentUnit.price}
            </span>
            {currentUnit.mrp > currentUnit.price && (
              <span className="text-xs text-muted line-through">
                ₹{currentUnit.mrp}
              </span>
            )}
          </div>

          {!product.inStock ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                requestNotify(product.id);
              }}
              className="h-10 px-3 rounded-full bg-[#F1F5F2] hover:bg-line text-muted text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Bell className="w-3.5 h-3.5" />
              {isNotified ? "Notified" : "Notify me"}
            </motion.button>
          ) : qty === 0 ? (
            <motion.button
              type="button"
              layout
              whileTap={{ scale: 0.94 }}
              transition={SPRING_TAP}
              onClick={handleAdd}
              aria-label={`Add ${product.name} to cart`}
              className="h-10 min-w-[74px] px-3.5 rounded-full border border-primary-btn text-primary-btn hover:bg-primary-soft bg-white text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
            >
              <span>Add</span>
              <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
            </motion.button>
          ) : (
            <motion.div
              layout
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              transition={SPRING_TAP}
              className="h-10 rounded-full bg-primary-btn text-white inline-flex items-center overflow-hidden shadow-[0_4px_12px_rgba(23,130,68,0.28)]"
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                aria-label="Decrease quantity"
                onClick={(e) => {
                  e.preventDefault();
                  updateCartQty(product.id, unitIndex, -1);
                }}
                className="w-9 h-full flex items-center justify-center hover:bg-primary-dark transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" strokeWidth={2.4} />
              </motion.button>
              <div className="w-6 text-center overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={qty}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="block text-xs font-bold"
                  >
                    {qty}
                  </motion.span>
                </AnimatePresence>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                aria-label="Increase quantity"
                onClick={(e) => {
                  e.preventDefault();
                  const rect = imgRef.current?.getBoundingClientRect() || null;
                  addToCart(product.id, unitIndex, 1, rect, true);
                }}
                className="w-9 h-full flex items-center justify-center hover:bg-primary-dark transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={2.4} />
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
