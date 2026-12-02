"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  Clock,
  IndianRupee,
  PackageCheck,
  Plus,
  TrendingUp,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { SALES_SERIES } from "@/data/store";
import Badge, { getOrderStatusTone } from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { EASE_SMOOTH, SPRING_TAP } from "@/lib/animations";

function AnimatedNum({ value, prefix = "" }) {
  return (
    <span>
      {prefix}
      {Number(value || 0).toLocaleString("en-IN")}
    </span>
  );
}

export default function AdminDashboardPage() {
  const { orders, products } = useStore();
  const [range, setRange] = useState("7d");

  const todayOrders = orders.length;
  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter(
    (o) => o.status === "Placed" || o.status === "Confirmed"
  ).length;
  const lowStockItems = products.filter((p) => p.stock <= 12);

  const series = SALES_SERIES[range];
  const maxVal = Math.max(...series.map((d) => d.revenue));
  const chartWidth = 640;
  const chartHeight = 200;
  const padX = 24;
  const padY = 20;

  const points = series.map((d, idx) => {
    const x =
      padX + (idx * (chartWidth - padX * 2)) / Math.max(1, series.length - 1);
    const y =
      chartHeight -
      padY -
      (d.revenue / maxVal) * (chartHeight - padY * 2);
    return { x, y, ...d };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${
    chartHeight - padY
  } L ${points[0].x} ${chartHeight - padY} Z`;

  const todayDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const statCards = [
    {
      label: "Today's Orders",
      val: todayOrders,
      prefix: "",
      trend: "+14%",
      positive: true,
      icon: PackageCheck,
      bg: "bg-[#E8F7EE]",
      color: "text-[#22A559]",
    },
    {
      label: "Revenue",
      val: totalRevenue,
      prefix: "₹",
      trend: "+18%",
      positive: true,
      icon: IndianRupee,
      bg: "bg-[#FFF1E6]",
      color: "text-[#FF8A3D]",
    },
    {
      label: "Pending Orders",
      val: pendingOrders,
      prefix: "",
      trend: "Live",
      positive: true,
      icon: Clock,
      bg: "bg-[#EEF6FF]",
      color: "text-[#2563EB]",
    },
    {
      label: "Low Stock",
      val: lowStockItems.length,
      prefix: "",
      trend: "Restock",
      positive: false,
      icon: AlertTriangle,
      bg: "bg-[#FFF0F0]",
      color: "text-[#E5484D]",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Greeting & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2D26]">
            Good afternoon, Admin 👋
          </h1>
          <p className="text-sm text-[#5B6B63]">{todayDate}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link href="/admin/products">
            <Button size="sm">
              <Plus className="w-4 h-4" />
              <span>Add product</span>
            </Button>
          </Link>
          <Link href="/admin/orders">
            <Button variant="outline" size="sm">
              <span>View pending orders</span>
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[24px] border border-[#E5EDE8] p-5 shadow-card space-y-3"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`w-10 h-10 rounded-2xl ${card.bg} ${card.color} flex items-center justify-center`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <span
                  className={`inline-flex items-center gap-0.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    card.positive
                      ? "bg-primary-soft text-primary-dark"
                      : "bg-[#FFF0F0] text-danger"
                  }`}
                >
                  <TrendingUp className="w-3 h-3" />
                  {card.trend}
                </span>
              </div>
              <div>
                <p className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2D26]">
                  <AnimatedNum value={card.val} prefix={card.prefix} />
                </p>
                <p className="text-xs font-medium text-[#5B6B63] mt-0.5">
                  {card.label}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Sales Chart */}
      <section className="bg-white rounded-[24px] border border-[#E5EDE8] p-5 sm:p-6 shadow-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-lg font-bold text-[#1F2D26]">
              Sales Performance
            </h2>
            <p className="text-xs text-[#5B6B63]">
              Daily & weekly neighborhood order revenue
            </p>
          </div>
          <div className="inline-flex p-1 rounded-full bg-[#F3F7F4] border border-[#E5EDE8]">
            {[
              { key: "7d", label: "7 Days" },
              { key: "30d", label: "30 Days" },
            ].map((t) => {
              const active = range === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setRange(t.key)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                    active ? "text-white" : "text-[#5B6B63]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="sales-range-pill"
                      transition={SPRING_TAP}
                      className="absolute inset-0 rounded-full bg-[#22A559]"
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight + 24}`}
            className="w-full min-w-[440px] h-56"
          >
            <defs>
              <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22A559" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#22A559" stopOpacity="0.01" />
              </linearGradient>
            </defs>
            <motion.path
              key={`area-${range}`}
              d={areaPath}
              fill="url(#salesGrad)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
            />
            <motion.path
              key={`line-${range}`}
              d={linePath}
              fill="none"
              stroke="#22A559"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, ease: EASE_SMOOTH }}
            />
            {points.map((pt) => (
              <g key={pt.label}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="5"
                  fill="#FFFFFF"
                  stroke="#22A559"
                  strokeWidth="3"
                />
                <text
                  x={pt.x}
                  y={chartHeight + 14}
                  textAnchor="middle"
                  className="fill-muted text-xs font-medium"
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </section>

      {/* Recent Orders + Low Stock List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-[24px] border border-[#E5EDE8] p-5 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-[#1F2D26]">
              Recent Orders
            </h2>
            <Link
              href="/admin/orders"
              className="text-xs font-semibold text-[#22A559] hover:underline"
            >
              Manage all →
            </Link>
          </div>
          <div className="divide-y divide-[#E5EDE8]">
            {orders.slice(0, 5).map((o) => (
              <div
                key={o.id}
                className="py-3 flex items-center justify-between gap-3 text-sm"
              >
                <div>
                  <p className="font-bold text-[#1F2D26]">
                    #{o.id} · {o.customerName}
                  </p>
                  <p className="text-xs text-muted">
                    {(() => {
                      const count = o.items.reduce((s, i) => s + i.qty, 0);
                      return `${count} ${count === 1 ? "item" : "items"}`;
                    })()}{" "}
                    · {o.paymentMethod}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge tone={getOrderStatusTone(o.status)}>{o.status}</Badge>
                  <span className="font-heading font-bold text-[#1F2D26]">
                    ₹{o.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-[24px] border border-[#E5EDE8] p-5 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-[#1F2D26]">
              Low Stock Watchlist
            </h2>
            <Link
              href="/admin/products"
              className="text-xs font-semibold text-[#22A559] hover:underline"
            >
              Restock →
            </Link>
          </div>
          <div className="space-y-3">
            {lowStockItems.slice(0, 5).map((p) => {
              const pct = Math.min(100, Math.round((p.stock / 30) * 100));
              return (
                <div key={p.id} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#1F2D26] truncate">{p.name}</span>
                    <span
                      className={
                        p.stock === 0 ? "text-[#E5484D]" : "text-[#D96014]"
                      }
                    >
                      {p.stock} left
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F3F7F4] overflow-hidden">
                    <div
                      style={{ width: `${pct}%` }}
                      className={`h-full rounded-full ${
                        p.stock === 0 ? "bg-[#E5484D]" : "bg-[#FF8A3D]"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
