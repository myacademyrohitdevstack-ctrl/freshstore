"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, MapPin, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import Button from "@/components/ui/Button";
import { EASE_SMOOTH } from "@/lib/animations";

const CONFETTI_PIECES = [
  { x: -72, y: -56, color: "#22A559", delay: 0.45, rotate: -25 },
  { x: 76, y: -50, color: "#FF8A3D", delay: 0.48, rotate: 30 },
  { x: -86, y: 12, color: "#FFC83D", delay: 0.52, rotate: 45 },
  { x: 88, y: 18, color: "#22A559", delay: 0.5, rotate: -35 },
  { x: -45, y: -82, color: "#FF8A3D", delay: 0.55, rotate: 15 },
  { x: 48, y: -78, color: "#FFC83D", delay: 0.54, rotate: -20 },
];

export default function OrderSuccessPage({ params }) {
  const { id } = use(params);
  const { orders } = useStore();
  const order = orders.find((o) => o.id === id) || orders[0];

  return (
    <div className="min-h-[82dvh] bg-gradient-to-b from-[#E8F7EE] via-[#F7FCF9] to-[#FAFAF5] px-4 py-10 flex items-center justify-center">
      <div className="w-full max-w-lg text-center space-y-6">
        {/* Sequenced Animated Checkmark + Leaf/Dot Confetti (< 1.5s) */}
        <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
          {CONFETTI_PIECES.map((c, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                x: c.x,
                y: c.y,
                scale: [0.4, 1.15, 0.7],
                rotate: c.rotate,
              }}
              transition={{ duration: 0.8, delay: c.delay, ease: EASE_SMOOTH }}
              style={{ backgroundColor: c.color }}
              className="absolute w-3 h-3 rounded-full"
            />
          ))}

          <svg viewBox="0 0 100 100" className="w-24 h-24">
            <motion.circle
              cx="50"
              cy="50"
              r="42"
              fill="#FFFFFF"
              stroke="#22A559"
              strokeWidth="6"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: EASE_SMOOTH }}
            />
            <motion.path
              d="M32 52 L45 65 L69 39"
              fill="none"
              stroke="#22A559"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay: 0.4, ease: EASE_SMOOTH }}
            />
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.55, ease: EASE_SMOOTH }}
          className="space-y-2"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#CFEAD9] px-3.5 py-1 text-xs font-bold text-[#1B8A4A]">
            Order ID #{order?.id || id}
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#1F2D26]">
            Order placed! 🎉
          </h1>
          <p className="text-sm text-[#5B6B63]">
            {order?.eta || "Arriving in 28 mins"} · Packing your fresh basket with care.
          </p>
        </motion.div>

        {order && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.72, ease: EASE_SMOOTH }}
            className="bg-white rounded-[24px] p-5 border border-[#E5EDE8] shadow-card text-left space-y-3"
          >
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5B6B63] flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4 text-[#22A559]" />
                {order.items.length} items
              </span>
              <span className="font-heading font-bold text-[#1F2D26]">
                ₹{order.total}
              </span>
            </div>
            <div className="flex items-start gap-2 text-xs text-[#5B6B63]">
              <MapPin className="w-4 h-4 text-[#22A559] shrink-0 mt-0.5" />
              <span>
                {order.address?.line1}, {order.address?.city} –{" "}
                {order.address?.pincode}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#5B6B63] pt-2 border-t border-[#E5EDE8]">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#FF8A3D]" />
                {order.slot}
              </span>
              <span className="font-semibold text-[#1F2D26]">
                {order.paymentMethod}
              </span>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.88, ease: EASE_SMOOTH }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
        >
          <Link href={`/orders/${order?.id || id}`} className="w-full sm:w-auto">
            <Button variant="accent" size="lg" shine className="w-full">
              <span>Track order live</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/" className="w-full sm:w-auto">
            <Button variant="ghost" size="lg" className="w-full">
              Continue shopping
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
