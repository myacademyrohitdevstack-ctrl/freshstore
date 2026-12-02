"use client";

import { use, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Bike,
  Check,
  ChevronDown,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ORDER_STEPS } from "@/data/store";
import Badge, { getOrderStatusTone } from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { EASE_SMOOTH, SPRING_TAP } from "@/lib/animations";

const HEADLINE_BY_STATUS = {
  Placed: "Order received by FreshCart",
  Confirmed: "Your order is confirmed",
  Packed: "Your order is being packed",
  "Out for delivery": "Your rider is on the way",
  Delivered: "Delivered fresh & on time!",
  Cancelled: "This order was cancelled",
};

export default function OrderTrackingPage({ params }) {
  const { id } = use(params);
  const { orders, advanceOrderStatus, updateOrderStatus, rateOrder } =
    useStore();
  const order = orders.find((o) => o.id === id) || orders[0];

  const [itemsOpen, setItemsOpen] = useState(true);
  const [hoverStar, setHoverStar] = useState(0);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-heading text-2xl font-bold text-[#1F2D26]">
          Order not found
        </h1>
        <Link href="/orders">
          <Button>View all orders</Button>
        </Link>
      </div>
    );
  }

  const currentStepIdx = ORDER_STEPS.findIndex((s) => s.key === order.status);
  const isCancelled = order.status === "Cancelled";
  const canCancel =
    !isCancelled && (order.status === "Placed" || order.status === "Confirmed");
  const showPartner =
    order.status === "Out for delivery" || order.status === "Delivered";
  const liveProgress =
    order.status === "Delivered"
      ? 100
      : order.status === "Out for delivery"
      ? 72
      : Math.max(14, ((currentStepIdx + 1) / ORDER_STEPS.length) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 py-6 pb-24 space-y-6">
      {/* Top back bar */}
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/orders"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B6B63] hover:text-[#1F2D26]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All orders</span>
        </Link>

        {/* Live simulation helper so client/demo can preview status transitions */}
        {!isCancelled && order.status !== "Delivered" && (
          <button
            type="button"
            onClick={() => advanceOrderStatus(order.id)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F7EE] hover:bg-[#D5EFE0] text-[#1B8A4A] px-3.5 py-1.5 text-xs font-semibold border border-[#BEE2CB] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#22A559]" />
            <span>Simulate next step</span>
          </button>
        )}
      </div>

      {/* 1. Mint Gradient Header Card */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_SMOOTH }}
        className="rounded-[28px] bg-gradient-to-br from-[#E8F7EE] via-[#F4FBF6] to-[#FFFFFF] border border-[#CFEAD9] p-6 sm:p-8 shadow-card space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#1B8A4A] border border-[#CFEAD9]">
            Order #{order.id}
          </span>
          <Badge tone={getOrderStatusTone(order.status)}>{order.status}</Badge>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={order.status}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
          >
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2D26]">
              {HEADLINE_BY_STATUS[order.status] || order.status}
            </h1>
            <p className="text-sm font-medium text-[#1B8A4A] mt-1">
              {order.eta}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* 3. Gliding Scooter Delivery Bar (active when Out for delivery) */}
        {!isCancelled && (
          <div className="pt-2">
            <div className="relative h-2.5 rounded-full bg-white border border-[#CFEAD9] overflow-visible">
              <motion.div
                initial={{ width: "8%" }}
                animate={{ width: `${liveProgress}%` }}
                transition={{ duration: 0.65, ease: EASE_SMOOTH }}
                className="h-full rounded-full bg-gradient-to-r from-primary-btn to-[#46CE7D]"
              />
              {order.status === "Out for delivery" && (
                <motion.div
                  initial={{ left: "15%" }}
                  animate={{ left: `${liveProgress}%` }}
                  transition={{ duration: 0.65, ease: EASE_SMOOTH }}
                  className="absolute -top-4 -translate-x-1/2 w-9 h-9 rounded-full bg-accent-btn text-white shadow-md flex items-center justify-center border-2 border-white"
                >
                  <Bike className="w-4 h-4" />
                </motion.div>
              )}
            </div>
          </div>
        )}
      </motion.section>

      {/* 2. Animated 5-Step Progress Timeline (Vertical mobile, Horizontal desktop) */}
      {!isCancelled && (
        <section className="bg-white rounded-[24px] border border-[#E5EDE8] p-5 sm:p-7 shadow-card">
          <h2 className="font-heading text-base font-bold text-[#1F2D26] mb-5">
            Live Order Progress
          </h2>

          {/* Desktop horizontal */}
          <div className="hidden md:grid grid-cols-5 gap-3">
            {ORDER_STEPS.map((step, idx) => {
              const completed = idx < currentStepIdx || order.status === "Delivered";
              const isCurrent =
                idx === currentStepIdx && order.status !== "Delivered";
              const upcoming = !completed && !isCurrent;
              const ts = order.timestamps?.[step.key];

              return (
                <div key={step.key} className="relative flex flex-col items-center text-center">
                  {/* Connector line */}
                  {idx < ORDER_STEPS.length - 1 && (
                    <div className="absolute top-4 left-1/2 w-full h-[3px] bg-[#E5EDE8] z-0">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{
                          width: idx < currentStepIdx ? "100%" : "0%",
                        }}
                        transition={{ duration: 0.35, delay: idx * 0.12 }}
                        className="h-full bg-[#22A559]"
                      />
                    </div>
                  )}

                  <motion.div
                    key={`${step.key}-${completed}-${isCurrent}`}
                    initial={{ scale: 0.85 }}
                    animate={{ scale: 1 }}
                    transition={SPRING_TAP}
                    className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center border-2 ${
                      completed
                        ? "bg-[#22A559] border-[#22A559] text-white"
                        : isCurrent
                        ? "bg-[#22A559] border-[#22A559] text-white"
                        : "bg-white border-[#CBD8D0] text-[#5B6B63]"
                    }`}
                  >
                    {isCurrent && (
                      <motion.span
                        animate={{ scale: [1, 1.55], opacity: [0.55, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                        className="absolute inset-0 rounded-full bg-[#22A559]"
                      />
                    )}
                    {completed ? (
                      <Check className="w-4 h-4 relative z-10" strokeWidth={2.5} />
                    ) : (
                      <span className="text-xs font-bold relative z-10">
                        {idx + 1}
                      </span>
                    )}
                  </motion.div>

                  <p
                    className={`mt-2.5 text-xs font-bold ${
                      upcoming ? "text-[#5B6B63]" : "text-[#1F2D26]"
                    }`}
                  >
                    {step.label}
                  </p>
                  <p className="text-xs text-muted mt-0.5 leading-snug">
                    {ts || (isCurrent ? step.description : "Pending")}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Mobile vertical */}
          <div className="md:hidden space-y-4">
            {ORDER_STEPS.map((step, idx) => {
              const completed = idx < currentStepIdx || order.status === "Delivered";
              const isCurrent =
                idx === currentStepIdx && order.status !== "Delivered";
              const ts = order.timestamps?.[step.key];

              return (
                <div key={step.key} className="flex gap-3.5 relative">
                  {idx < ORDER_STEPS.length - 1 && (
                    <span
                      className={`absolute left-[15px] top-8 bottom-[-18px] w-[2px] ${
                        idx < currentStepIdx
                          ? "bg-[#22A559]"
                          : "border-l-2 border-dashed border-[#CBD8D0]"
                      }`}
                    />
                  )}
                  <div
                    className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2 ${
                      completed || isCurrent
                        ? "bg-[#22A559] border-[#22A559] text-white"
                        : "bg-white border-[#CBD8D0] text-[#5B6B63]"
                    }`}
                  >
                    {isCurrent && (
                      <motion.span
                        animate={{ scale: [1, 1.55], opacity: [0.55, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute inset-0 rounded-full bg-[#22A559]"
                      />
                    )}
                    {completed ? (
                      <Check className="w-4 h-4 relative z-10" />
                    ) : (
                      <span className="text-xs font-bold relative z-10">
                        {idx + 1}
                      </span>
                    )}
                  </div>
                  <div className="pb-2">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-[#1F2D26]">
                        {step.label}
                      </p>
                      {ts && (
                        <span className="text-xs font-medium text-primary-btn">
                          {ts}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#5B6B63] mt-0.5">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Delivered state: celebratory Rating slide-up card */}
      {order.status === "Delivered" && (
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_SMOOTH }}
          className="rounded-[24px] bg-[#FFF1E6] border border-[#FFD6B8] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <h3 className="font-heading text-lg font-bold text-[#1F2D26]">
              {order.rating
                ? `You rated this delivery ${order.rating}/5 ⭐`
                : "How was your FreshCart delivery?"}
            </h3>
            <p className="text-xs text-[#5B6B63]">
              Your feedback helps our neighborhood store and riders keep things crisp.
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = (hoverStar || order.rating || 0) >= star;
              return (
                <motion.button
                  key={star}
                  type="button"
                  whileTap={{ scale: 0.85 }}
                  onMouseEnter={() => setHoverStar(star)}
                  onMouseLeave={() => setHoverStar(0)}
                  onClick={() => rateOrder(order.id, star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-1.5 cursor-pointer"
                >
                  <Star
                    className={`w-6 h-6 transition-colors ${
                      filled
                        ? "fill-[#FFC83D] text-[#FFC83D]"
                        : "text-[#C9B3A1]"
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>
        </motion.section>
      )}

      {/* 4. Delivery Partner Card */}
      {showPartner && order.partner && (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[24px] border border-[#E5EDE8] p-5 shadow-card flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <span className="w-12 h-12 rounded-full bg-[#E8F7EE] text-[#1B8A4A] font-heading font-bold flex items-center justify-center text-base">
              {order.partner.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)}
            </span>
            <div>
              <p className="text-sm font-bold text-[#1F2D26]">
                {order.partner.name}
              </p>
              <p className="text-xs text-[#5B6B63]">
                {order.partner.vehicle} · ⭐ {order.partner.rating}
              </p>
            </div>
          </div>
          <a href={`tel:${order.partner.phone}`}>
            <Button variant="soft" size="sm">
              <Phone className="w-4 h-4" />
              <span>Call rider</span>
            </Button>
          </a>
        </motion.section>
      )}

      {/* 5. Collapsible Order Items + Bill + Address */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-7 bg-white rounded-[24px] border border-[#E5EDE8] shadow-card overflow-hidden">
          <button
            type="button"
            onClick={() => setItemsOpen((v) => !v)}
            className="w-full px-5 py-4 flex items-center justify-between text-left border-b border-[#E5EDE8] cursor-pointer"
          >
            <span className="font-heading text-base font-bold text-[#1F2D26]">
              Items in this order ({order.items.length})
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[#5B6B63] transition-transform ${
                itemsOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          <AnimatePresence initial={false}>
            {itemsOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="divide-y divide-[#E5EDE8]/70 overflow-hidden"
              >
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="px-5 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={42}
                        height={42}
                        className="rounded-xl bg-[#F5FAF7] p-1 object-contain"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#1F2D26]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#5B6B63]">
                          {item.unit} × {item.qty}
                        </p>
                      </div>
                    </div>
                    <span className="font-heading text-sm font-bold text-[#1F2D26]">
                      ₹{item.price * item.qty}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="md:col-span-5 space-y-4">
          <div className="bg-white rounded-[24px] border border-[#E5EDE8] p-5 shadow-card space-y-2 text-sm">
            <h3 className="font-heading text-base font-bold text-[#1F2D26] mb-2">
              Bill Summary
            </h3>
            <div className="flex justify-between text-[#5B6B63]">
              <span>Payment</span>
              <span className="font-medium text-[#1F2D26]">
                {order.paymentMethod}
              </span>
            </div>
            <div className="flex justify-between text-[#5B6B63]">
              <span>Delivery fee</span>
              <span className="font-semibold text-[#22A559]">
                {order.deliveryFee === 0 ? "FREE" : `₹${order.deliveryFee}`}
              </span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[#22A559] font-medium">
                <span>Discount ({order.couponCode})</span>
                <span>−₹{order.discount}</span>
              </div>
            )}
            <div className="pt-2 border-t border-[#E5EDE8] flex justify-between font-heading text-base font-bold text-[#1F2D26]">
              <span>Paid / Total</span>
              <span>₹{order.total}</span>
            </div>
          </div>

          <div className="bg-white rounded-[24px] border border-[#E5EDE8] p-5 shadow-card space-y-1.5">
            <p className="text-xs font-bold text-[#5B6B63] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#22A559]" /> Delivery Address
            </p>
            <p className="text-sm font-bold text-[#1F2D26]">
              {order.address?.name} ({order.address?.tag || "Home"})
            </p>
            <p className="text-xs text-[#5B6B63]">
              {order.address?.line1}, {order.address?.city} –{" "}
              {order.address?.pincode}
            </p>
          </div>
        </div>
      </div>

      {/* 6. Help Card */}
      <section className="bg-white rounded-[24px] border border-[#E5EDE8] p-5 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-heading text-base font-bold text-[#1F2D26]">
            Need help with this order?
          </h3>
          <p className="text-xs text-[#5B6B63]">
            Our Mohali store team responds in under 2 minutes.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <a href="tel:+919876500100">
            <Button variant="outline" size="sm">
              <Phone className="w-3.5 h-3.5" />
              <span>Call store</span>
            </Button>
          </a>
          <a
            href={`https://wa.me/919876500100?text=${encodeURIComponent(
              `Hi FreshCart, help with order #${order.id}`
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            <Button size="sm">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </Button>
          </a>
          {canCancel && (
            <button
              type="button"
              onClick={() => updateOrderStatus(order.id, "Cancelled")}
              className="px-3 py-2 text-xs font-semibold text-[#E5484D] hover:underline cursor-pointer"
            >
              Cancel order
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
