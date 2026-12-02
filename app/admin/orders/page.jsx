"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ORDER_STEPS } from "@/data/store";
import Badge, { getOrderStatusTone } from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { drawerRight } from "@/lib/animations";

const STATUS_TABS = [
  "All",
  "Placed",
  "Confirmed",
  "Packed",
  "Out for delivery",
  "Delivered",
  "Cancelled",
];

const QUICK_NEXT_LABEL = {
  Placed: "Confirm",
  Confirmed: "Pack",
  Packed: "Dispatch",
  "Out for delivery": "Deliver",
};

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus, advanceOrderStatus } = useStore();
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || null;

  useEffect(() => {
    if (!selectedOrderId) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedOrderId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedOrderId]);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (statusFilter !== "All" && o.status !== statusFilter) return false;
      if (
        search.trim() &&
        !o.id.toLowerCase().includes(search.toLowerCase()) &&
        !o.customerName.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [orders, statusFilter, search]);

  const getNextLabel = (status) => {
    const idx = ORDER_STEPS.findIndex((s) => s.key === status);
    if (idx > -1 && idx < ORDER_STEPS.length - 1) {
      return `Mark as ${ORDER_STEPS[idx + 1].key}`;
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-ink">
            Orders Management
          </h1>
          <p className="text-xs text-muted">
            Advance orders in one tap or click any row to view full basket details
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order ID or name…"
            aria-label="Search orders"
            className="w-full h-10 pl-10 pr-4 rounded-full bg-card border border-line text-xs text-ink focus:outline-none focus:border-primary-btn"
          />
        </div>
      </div>

      {/* Status filter tabs with counts (wraps cleanly on mobile) */}
      <div className="flex flex-wrap gap-2">
        {STATUS_TABS.map((tab) => {
          const count =
            tab === "All"
              ? orders.length
              : orders.filter((o) => o.status === tab).length;
          const active = statusFilter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`h-9 px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                active
                  ? "bg-primary-btn text-white border-primary-btn"
                  : "bg-card text-muted border-line hover:text-ink"
              }`}
            >
              <span>{tab}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-xs ${
                  active ? "bg-white/20 text-white" : "bg-[#F3F7F4]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-card rounded-[24px] border border-line shadow-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-bg border-b border-line text-xs font-bold uppercase tracking-wider text-muted">
              <th className="py-3.5 px-5">Order ID</th>
              <th className="py-3.5 px-4">Customer</th>
              <th className="py-3.5 px-4">Items</th>
              <th className="py-3.5 px-4">Total</th>
              <th className="py-3.5 px-4">Payment</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-5 text-right">Quick Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/70 text-sm">
            {filtered.map((order, idx) => {
              const totalItems = order.items.reduce((s, i) => s + i.qty, 0);
              const quickAction = QUICK_NEXT_LABEL[order.status];
              return (
                <motion.tr
                  key={order.id}
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.02 }}
                  onClick={() => setSelectedOrderId(order.id)}
                  className="hover:bg-primary-soft/35 cursor-pointer transition-colors"
                >
                  <td className="py-3.5 px-5 font-bold text-ink">
                    <span className="inline-flex items-center gap-2">
                      {order.status === "Placed" && (
                        <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                      )}
                      #{order.id}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-ink">
                      {order.customerName}
                    </p>
                    <p className="text-xs text-muted">{order.customerPhone}</p>
                  </td>
                  <td className="py-3.5 px-4 text-muted">
                    {totalItems} {totalItems === 1 ? "item" : "items"}
                  </td>
                  <td className="py-3.5 px-4 font-heading font-bold text-ink">
                    ₹{order.total}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-muted">
                    {order.paymentMethod}
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge tone={getOrderStatusTone(order.status)}>
                      {order.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <div className="inline-flex items-center gap-2">
                      {quickAction && (
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            advanceOrderStatus(order.id);
                          }}
                        >
                          {quickAction}
                        </Button>
                      )}
                      <Button
                        variant="soft"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOrderId(order.id);
                        }}
                      >
                        View
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {filtered.map((order) => {
          const totalItems = order.items.reduce((s, i) => s + i.qty, 0);
          const quickAction = QUICK_NEXT_LABEL[order.status];
          return (
            <div
              key={order.id}
              onClick={() => setSelectedOrderId(order.id)}
              className="bg-card rounded-[22px] border border-line p-4 shadow-card space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-ink flex items-center gap-1.5">
                  {order.status === "Placed" && (
                    <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                  )}
                  #{order.id}
                </span>
                <Badge tone={getOrderStatusTone(order.status)}>
                  {order.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-ink">
                  {order.customerName}
                </span>
                <span className="font-heading font-bold text-ink">
                  ₹{order.total}
                </span>
              </div>
              <p className="text-xs text-muted">
                {totalItems} {totalItems === 1 ? "item" : "items"} ·{" "}
                {order.paymentMethod}
              </p>
              {quickAction && (
                <div className="pt-1 flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      advanceOrderStatus(order.id);
                    }}
                  >
                    Mark as {quickAction}
                  </Button>
                  <Button
                    variant="soft"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedOrderId(order.id);
                    }}
                  >
                    Details
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Slide-over Order Detail Panel */}
      <AnimatePresence>
        {selectedOrder && (
          <div
            className="fixed inset-0 z-[80]"
            role="dialog"
            aria-modal="true"
            aria-label={`Order ${selectedOrder.id} details`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrderId(null)}
              className="absolute inset-0 bg-ink/25 backdrop-blur-xs"
            />
            <motion.aside
              variants={drawerRight}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-card border-l border-line shadow-2xl flex flex-col"
            >
              <div className="p-5 border-b border-line flex items-center justify-between">
                <div>
                  <h2 className="font-heading text-lg font-bold text-ink">
                    Order #{selectedOrder.id}
                  </h2>
                  <p className="text-xs text-muted">
                    {selectedOrder.customerName} · {selectedOrder.customerPhone}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close panel"
                  onClick={() => setSelectedOrderId(null)}
                  className="w-10 h-10 rounded-full hover:bg-[#F3F7F4] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-5">
                <div className="rounded-2xl bg-bg border border-line p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-muted">
                      Fulfillment Stepper
                    </span>
                    <Badge tone={getOrderStatusTone(selectedOrder.status)}>
                      {selectedOrder.status}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    {ORDER_STEPS.map((st, idx) => {
                      const currentIdx = ORDER_STEPS.findIndex(
                        (s) => s.key === selectedOrder.status
                      );
                      const done = idx <= currentIdx;
                      return (
                        <div key={st.key} className="flex items-center gap-2.5">
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                              done
                                ? "bg-primary-btn text-white"
                                : "bg-line text-muted"
                            }`}
                          >
                            {done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                          </span>
                          <span
                            className={`text-xs font-semibold ${
                              done ? "text-ink" : "text-muted"
                            }`}
                          >
                            {st.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold text-muted uppercase">
                    Basket Items
                  </p>
                  <div className="divide-y divide-line border border-line rounded-2xl">
                    {selectedOrder.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 flex items-center justify-between text-xs"
                      >
                        <div>
                          <p className="font-semibold text-ink">{item.name}</p>
                          <p className="text-muted">
                            {item.unit} × {item.qty}
                          </p>
                        </div>
                        <span className="font-bold text-ink">
                          ₹{item.price * item.qty}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-bg border border-line p-4 text-xs space-y-1">
                  <p className="font-bold text-ink">Delivery Address</p>
                  <p className="text-muted">
                    {selectedOrder.address?.line1}, {selectedOrder.address?.city}{" "}
                    – {selectedOrder.address?.pincode}
                  </p>
                  <p className="font-bold text-ink pt-1">
                    Total: ₹{selectedOrder.total} ({selectedOrder.paymentMethod})
                  </p>
                </div>
              </div>

              <div className="p-4 border-t border-line bg-card space-y-2">
                {getNextLabel(selectedOrder.status) && (
                  <Button
                    size="lg"
                    className="w-full"
                    onClick={() => advanceOrderStatus(selectedOrder.id)}
                  >
                    {getNextLabel(selectedOrder.status)}
                  </Button>
                )}
                {selectedOrder.status !== "Cancelled" &&
                  selectedOrder.status !== "Delivered" && (
                    <Button
                      variant="danger"
                      size="sm"
                      className="w-full"
                      onClick={() =>
                        updateOrderStatus(selectedOrder.id, "Cancelled")
                      }
                    >
                      Cancel order
                    </Button>
                  )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
