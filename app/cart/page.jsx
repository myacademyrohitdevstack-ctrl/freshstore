"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import Button from "@/components/ui/Button";

export default function CartPage() {
  const router = useRouter();
  const {
    detailedCart,
    cartSummary,
    updateCartQty,
    removeFromCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useStore();
  const [couponInput, setCouponInput] = useState("");

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8 pb-24">
      <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2D26] mb-6">
        My Cart ({cartSummary.itemCount})
      </h1>

      {detailedCart.length === 0 ? (
        <div className="bg-white rounded-[28px] border border-[#E5EDE8] p-12 text-center shadow-card flex flex-col items-center">
          <Image
            src="/images/illustrations/empty-cart.svg"
            alt="Empty cart"
            width={190}
            height={170}
          />
          <h2 className="font-heading text-xl font-bold text-[#1F2D26] mt-4">
            Your cart is feeling light
          </h2>
          <p className="text-sm text-[#5B6B63] mt-1 max-w-sm">
            Explore fresh vegetables, fruits, and morning dairy to fill your basket.
          </p>
          <Button className="mt-5" onClick={() => router.push("/products")}>
            Start shopping
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl bg-[#E8F7EE] border border-[#CFEAD9] p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#1B8A4A] mb-2">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#22A559]" />
                  {cartSummary.remainingForFree > 0
                    ? `Add ₹${cartSummary.remainingForFree} more for FREE delivery`
                    : "You unlocked free delivery! 🎉"}
                </span>
                <span>{cartSummary.freeProgress}%</span>
              </div>
              <div className="h-2 rounded-full bg-white overflow-hidden">
                <motion.div
                  animate={{ width: `${cartSummary.freeProgress}%` }}
                  className="h-full rounded-full bg-[#22A559]"
                />
              </div>
            </div>

            <div className="space-y-3">
              {detailedCart.map((item) => (
                <div
                  key={`${item.productId}-${item.unitIndex}`}
                  className="bg-white rounded-[24px] p-4 border border-[#E5EDE8] shadow-card flex items-center gap-4"
                >
                  <Link
                    href={`/product/${item.product.slug}`}
                    className="w-18 h-18 rounded-2xl bg-[#F5FAF7] p-2 flex items-center justify-center shrink-0"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      width={56}
                      height={56}
                      className="object-contain"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="font-semibold text-[#1F2D26] hover:text-[#22A559] block truncate"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-xs text-[#5B6B63]">{item.unit.label}</p>
                    <p className="font-heading text-base font-bold text-[#1F2D26] mt-1">
                      ₹{item.lineTotal}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-9 rounded-full bg-[#22A559] text-white inline-flex items-center px-1.5 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQty(item.productId, item.unitIndex, -1)
                        }
                        className="w-7 h-7 flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQty(item.productId, item.unitIndex, 1)
                        }
                        className="w-7 h-7 flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      aria-label="Remove item"
                      onClick={() =>
                        removeFromCart(item.productId, item.unitIndex)
                      }
                      className="p-2 text-[#5B6B63] hover:text-[#E5484D] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white rounded-[24px] p-6 border border-[#E5EDE8] shadow-card space-y-5 sticky top-28">
            <h2 className="font-heading text-lg font-bold text-[#1F2D26]">
              Bill Summary
            </h2>
            <div className="rounded-2xl bg-[#FFF1E6] border border-dashed border-[#FF8A3D] p-3">
              {appliedCoupon ? (
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#1B8A4A] flex items-center gap-1.5">
                    <Check className="w-4 h-4" />
                    {appliedCoupon.code} applied (−₹{cartSummary.couponDiscount})
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-[#E5484D] font-semibold cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    applyCoupon(couponInput);
                  }}
                  className="flex items-center gap-2"
                >
                  <Tag className="w-4 h-4 text-[#FF8A3D]" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="FRESH50"
                    className="flex-1 bg-white h-9 px-3 rounded-xl text-xs border border-[#FFD6B8] focus:outline-none"
                  />
                  <Button type="submit" variant="accent" size="sm">
                    Apply
                  </Button>
                </form>
              )}
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#5B6B63]">
                <span>Item total</span>
                <span className="font-medium text-[#1F2D26]">
                  ₹{cartSummary.itemTotal}
                </span>
              </div>
              <div className="flex justify-between text-[#5B6B63]">
                <span>Delivery fee</span>
                <span className="font-semibold text-[#22A559]">
                  {cartSummary.deliveryFee === 0
                    ? "FREE"
                    : `₹${cartSummary.deliveryFee}`}
                </span>
              </div>
              {cartSummary.couponDiscount > 0 && (
                <div className="flex justify-between text-[#22A559] font-medium">
                  <span>Discount</span>
                  <span>−₹{cartSummary.couponDiscount}</span>
                </div>
              )}
              <div className="pt-3 border-t border-[#E5EDE8] flex justify-between font-heading text-lg font-bold text-[#1F2D26]">
                <span>Total</span>
                <span>₹{cartSummary.total}</span>
              </div>
            </div>

            <Button
              variant="accent"
              size="lg"
              shine
              className="w-full"
              onClick={() => router.push("/checkout")}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Proceed to checkout · ₹{cartSummary.total}</span>
            </Button>
          </aside>
        </div>
      )}
    </div>
  );
}
