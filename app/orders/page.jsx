"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import Badge, { getOrderStatusTone } from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { EASE_SMOOTH, fadeInUp, SPRING_TAP, staggerContainer } from "@/lib/animations";

const FILTER_TABS = ["All", "Active", "Delivered", "Cancelled"];

export default function MyOrdersPage() {
  const { orders, reorderItems } = useStore();
  const [tab, setTab] = useState("All");

  const filtered = useMemo(() => {
    if (tab === "All") return orders;
    if (tab === "Active") {
      return orders.filter(
        (o) => o.status !== "Delivered" && o.status !== "Cancelled"
      );
    }
    return orders.filter((o) => o.status === tab);
  }, [orders, tab]);

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 py-8 pb-24 space-y-6">
      <div>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2D26]">
          My Orders
        </h1>
        <p className="text-sm text-[#5B6B63]">
          Track live deliveries or reorder your weekly staples in one tap
        </p>
      </div>

      {/* Filter tabs with gliding underline */}
      <div className="flex items-center gap-6 border-b border-[#E5EDE8] overflow-x-auto no-scrollbar">
        {FILTER_TABS.map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`relative pb-3 text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                active ? "text-[#22A559]" : "text-[#5B6B63] hover:text-[#1F2D26]"
              }`}
            >
              {t}
              {active && (
                <motion.span
                  layoutId="orders-tab-underline"
                  transition={SPRING_TAP}
                  className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#22A559]"
                />
              )}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-[24px] border border-[#E5EDE8] p-10 text-center shadow-card flex flex-col items-center">
          <Image
            src="/images/illustrations/empty-orders.svg"
            alt="No orders"
            width={175}
            height={160}
          />
          <h2 className="font-heading text-lg font-bold text-[#1F2D26] mt-3">
            No orders yet. Your first order is just a tap away.
          </h2>
          <Link href="/products" className="mt-4">
            <Button>Browse fresh groceries</Button>
          </Link>
        </div>
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {filtered.map((order) => {
            const extraCount = Math.max(0, order.items.length - 3);
            const dateLabel = new Date(order.createdAt).toLocaleDateString(
              "en-IN",
              { day: "numeric", month: "short", year: "numeric" }
            );
            return (
              <motion.article
                key={order.id}
                variants={fadeInUp}
                transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                className="bg-white rounded-[24px] border border-[#E5EDE8] p-5 shadow-card space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-heading text-base font-bold text-[#1F2D26]">
                      Order #{order.id}
                    </p>
                    <p className="text-xs text-[#5B6B63]">
                      {dateLabel} · {order.slot}
                    </p>
                  </div>
                  <Badge tone={getOrderStatusTone(order.status)}>
                    {order.status}
                  </Badge>
                </div>

                {/* Thumbnail stack (up to 3 + "+N") */}
                <div className="flex items-center gap-2.5">
                  {order.items.slice(0, 3).map((item, idx) => (
                    <div
                      key={`${order.id}-${idx}`}
                      className="w-13 h-13 rounded-2xl bg-[#F5FAF7] border border-[#E5EDE8] p-1.5 flex items-center justify-center"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={42}
                        height={42}
                        className="object-contain"
                      />
                    </div>
                  ))}
                  {extraCount > 0 && (
                    <span className="w-13 h-13 rounded-2xl bg-[#E8F7EE] text-[#1B8A4A] text-xs font-bold flex items-center justify-center">
                      +{extraCount}
                    </span>
                  )}
                  <div className="ml-auto text-right">
                    <p className="text-xs text-[#5B6B63]">
                      {order.items.reduce((s, i) => s + i.qty, 0)} items
                    </p>
                    <p className="font-heading text-lg font-bold text-[#1F2D26]">
                      ₹{order.total}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E5EDE8] flex flex-wrap items-center justify-end gap-2.5">
                  <Link href={`/orders/${order.id}`}>
                    <Button variant="outline" size="sm">
                      <span>Track</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                  <Button size="sm" onClick={() => reorderItems(order)}>
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Order again</span>
                  </Button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
