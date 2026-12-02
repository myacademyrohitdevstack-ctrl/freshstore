"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import Button from "@/components/ui/Button";
import {
  drawerRight,
  sheetBottom,
  SPRING_TAP,
} from "@/lib/animations";

export default function CartDrawer() {
  const router = useRouter();
  const {
    isCartOpen,
    setIsCartOpen,
    detailedCart,
    cartSummary,
    updateCartQty,
    removeFromCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponSuccess, setCouponSuccess] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsCartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (res.ok) {
      setCouponSuccess(true);
      setTimeout(() => setCouponSuccess(false), 1400);
    }
  };

  const renderBody = () => (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="px-5 py-3.5 border-b border-line flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <h2 className="font-heading text-lg font-bold text-ink">My Cart</h2>
          <span className="rounded-full bg-primary-soft text-primary-dark text-xs font-bold px-2.5 py-0.5">
            {cartSummary.itemCount}{" "}
            {cartSummary.itemCount === 1 ? "item" : "items"}
          </span>
        </div>
        <button
          type="button"
          aria-label="Close cart"
          onClick={() => setIsCartOpen(false)}
          className="w-10 h-10 rounded-full hover:bg-[#F3F7F4] flex items-center justify-center text-muted cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {detailedCart.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/images/illustrations/empty-cart.svg"
              alt="Empty cart"
              width={180}
              height={165}
            />
          </motion.div>
          <h3 className="font-heading text-lg font-bold text-ink mt-3">
            Your cart is feeling light
          </h3>
          <p className="text-sm text-muted mt-1 max-w-xs">
            Fill your basket with farm-fresh veggies, warm sourdough, and morning milk.
          </p>
          <Button
            className="mt-5"
            onClick={() => {
              setIsCartOpen(false);
              router.push("/products");
            }}
          >
            Start shopping
          </Button>
        </div>
      ) : (
        <>
          <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-4">
            <div className="rounded-2xl bg-primary-soft/80 border border-[#CFEAD9] p-3.5 relative overflow-hidden">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-primary-dark mb-2">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-primary-btn" />
                  {cartSummary.remainingForFree > 0 ? (
                    <>
                      Add <strong>₹{cartSummary.remainingForFree}</strong> more for FREE delivery
                    </>
                  ) : (
                    <>You unlocked free delivery! 🎉</>
                  )}
                </span>
                <span>{cartSummary.freeProgress}%</span>
              </div>
              <div className="h-2 rounded-full bg-white overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{ width: `${cartSummary.freeProgress}%` }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-primary-btn to-[#4AD382]"
                />
              </div>
              {cartSummary.remainingForFree === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute right-3 top-2 text-accent-btn"
                >
                  <Sparkles className="w-4 h-4" />
                </motion.div>
              )}
            </div>

            <div className="space-y-3">
              <AnimatePresence initial={false}>
                {detailedCart.map((item) => (
                  <motion.div
                    key={`${item.productId}-${item.unitIndex}`}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0, x: -40 }}
                    transition={{ duration: 0.24 }}
                    drag="x"
                    dragConstraints={{ left: -90, right: 0 }}
                    dragElastic={0.1}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -70) {
                        removeFromCart(item.productId, item.unitIndex);
                      }
                    }}
                    className="bg-card rounded-2xl border border-line p-3 flex items-center gap-3"
                  >
                    <Link
                      href={`/product/${item.product.slug}`}
                      onClick={() => setIsCartOpen(false)}
                      className="w-14 h-14 rounded-2xl bg-[#F5FAF7] flex items-center justify-center p-1.5 shrink-0"
                    >
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        width={48}
                        height={48}
                        className="object-contain"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/product/${item.product.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="text-sm font-semibold text-ink truncate block hover:text-primary-btn"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-muted">{item.unit.label}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="font-heading text-sm font-bold text-ink">
                          ₹{item.lineTotal}
                        </span>
                        {item.lineMrp > item.lineTotal && (
                          <span className="text-xs text-muted line-through">
                            ₹{item.lineMrp}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <div className="h-9 rounded-full bg-primary-btn text-white inline-flex items-center overflow-hidden">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.85 }}
                          onClick={() =>
                            updateCartQty(item.productId, item.unitIndex, -1)
                          }
                          aria-label="Decrease"
                          className="w-8 h-full flex items-center justify-center hover:bg-primary-dark cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </motion.button>
                        <span className="w-6 text-center text-xs font-bold">
                          {item.qty}
                        </span>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.85 }}
                          onClick={() =>
                            updateCartQty(item.productId, item.unitIndex, 1)
                          }
                          aria-label="Increase"
                          className="w-8 h-full flex items-center justify-center hover:bg-primary-dark cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </motion.button>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.productId, item.unitIndex)
                        }
                        className="text-xs text-muted hover:text-danger inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="rounded-2xl bg-accent-soft border border-dashed border-accent p-3.5">
              {appliedCoupon ? (
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-primary-btn text-white flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-ink">
                        {appliedCoupon.code} applied
                      </p>
                      <p className="text-xs text-primary-dark">
                        Saving ₹{cartSummary.couponDiscount} on this basket
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-xs font-semibold text-danger hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-accent-btn shrink-0" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Try FRESH50 or MORNING15"
                    aria-label="Coupon code"
                    className="flex-1 bg-white h-10 px-3 rounded-xl text-xs text-ink border border-[#FFD6B8] focus:outline-none focus:border-accent-btn"
                  />
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.94 }}
                    transition={SPRING_TAP}
                    className="h-10 px-4 rounded-full bg-accent-btn text-white text-xs font-semibold cursor-pointer"
                  >
                    {couponSuccess ? <Check className="w-4 h-4" /> : "Apply"}
                  </motion.button>
                </form>
              )}
            </div>

            <div className="rounded-2xl bg-bg border border-line p-4 space-y-2 text-sm">
              <div className="flex justify-between text-muted">
                <span>Item total</span>
                <span className="font-medium text-ink">
                  ₹{cartSummary.itemTotal}
                </span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Delivery fee</span>
                <span
                  className={
                    cartSummary.deliveryFee === 0
                      ? "font-semibold text-primary-btn"
                      : "font-medium text-ink"
                  }
                >
                  {cartSummary.deliveryFee === 0
                    ? "FREE"
                    : `₹${cartSummary.deliveryFee}`}
                </span>
              </div>
              {cartSummary.couponDiscount > 0 && (
                <div className="flex justify-between text-primary-btn font-medium">
                  <span>Coupon discount</span>
                  <span>−₹{cartSummary.couponDiscount}</span>
                </div>
              )}
              <div className="pt-2 border-t border-line flex justify-between items-center">
                <span className="font-heading font-bold text-ink">
                  Grand Total
                </span>
                <motion.span
                  key={cartSummary.total}
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  className="font-heading text-lg font-bold text-ink"
                >
                  ₹{cartSummary.total}
                </motion.span>
              </div>
            </div>
          </div>

          <div className="px-4 pt-3 pb-safe border-t border-line bg-card space-y-1.5 shrink-0">
            <Button
              variant="accent"
              size="lg"
              shine
              className="w-full"
              onClick={() => {
                setIsCartOpen(false);
                router.push("/checkout");
              }}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Proceed to checkout · ₹{cartSummary.total}</span>
            </Button>
            <Link
              href="/cart"
              onClick={() => setIsCartOpen(false)}
              className="block text-center text-xs font-semibold text-muted hover:text-primary-btn py-1.5"
            >
              View full cart page
            </Link>
          </div>
        </>
      )}
    </div>
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-[70]"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-ink/25 backdrop-blur-xs"
          />

          <motion.aside
            variants={drawerRight}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="hidden md:flex flex-col absolute right-0 top-0 bottom-0 w-[440px] bg-card shadow-2xl border-l border-line"
          >
            {renderBody()}
          </motion.aside>

          <motion.aside
            variants={sheetBottom}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden flex flex-col absolute left-0 right-0 bottom-0 max-h-[88dvh] bg-card rounded-t-[28px] shadow-2xl border-t border-line overflow-hidden"
          >
            <div className="flex justify-center pt-2.5 pb-1 shrink-0">
              <span className="w-10 h-1.5 rounded-full bg-[#DCE6E0]" />
            </div>
            {renderBody()}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
