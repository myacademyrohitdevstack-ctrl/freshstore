"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import Badge, { getOrderStatusTone } from "@/components/ui/Badge";
import { drawerRight } from "@/lib/animations";

export default function AdminCustomersPage() {
  const { customers, orders } = useStore();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.area.toLowerCase().includes(search.toLowerCase())
  );

  const customerOrders = selected
    ? orders.filter(
        (o) =>
          o.customerName.toLowerCase() === selected.name.toLowerCase() ||
          o.customerPhone === selected.phone
      )
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#1F2D26]">
            Customers ({customers.length})
          </h1>
          <p className="text-xs text-[#5B6B63]">
            Click any neighbor to inspect their order history
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#5B6B63] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, area…"
            className="w-full h-10 pl-10 pr-4 rounded-full bg-white border border-[#E5EDE8] text-xs focus:outline-none focus:border-[#22A559]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c) => {
          const initials = c.name
            .split(" ")
            .map((p) => p[0])
            .join("")
            .slice(0, 2);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelected(c)}
              className="text-left bg-white rounded-[24px] border border-[#E5EDE8] p-5 shadow-card hover:shadow-card-hover transition-shadow space-y-3 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-full bg-[#E8F7EE] text-[#1B8A4A] font-heading font-bold flex items-center justify-center shrink-0">
                  {initials}
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-base font-bold text-[#1F2D26] truncate">
                    {c.name}
                  </p>
                  <p className="text-xs text-[#5B6B63]">{c.phone}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E5EDE8] text-xs">
                <div>
                  <p className="text-[#5B6B63]">Orders</p>
                  <p className="font-bold text-[#1F2D26]">{c.ordersCount}</p>
                </div>
                <div>
                  <p className="text-[#5B6B63]">Spent</p>
                  <p className="font-bold text-[#22A559]">
                    ₹{c.totalSpent.toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <p className="text-[#5B6B63]">Last</p>
                  <p className="font-semibold text-[#1F2D26] truncate">
                    {c.lastOrder}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-[80]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-[#1F2D26]/25 backdrop-blur-xs"
            />
            <motion.aside
              variants={drawerRight}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white border-l border-[#E5EDE8] shadow-2xl p-6 overflow-y-auto space-y-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#1F2D26]">
                    {selected.name}
                  </h2>
                  <p className="text-xs text-[#5B6B63]">
                    {selected.area} · {selected.phone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-full hover:bg-[#F3F7F4] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold uppercase text-[#5B6B63]">
                  Order History ({customerOrders.length})
                </p>
                {customerOrders.length === 0 ? (
                  <p className="text-sm text-[#5B6B63]">
                    No recent active orders in queue.
                  </p>
                ) : (
                  customerOrders.map((o) => (
                    <div
                      key={o.id}
                      className="rounded-2xl border border-[#E5EDE8] p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-[#1F2D26]">
                          #{o.id}
                        </span>
                        <Badge tone={getOrderStatusTone(o.status)}>
                          {o.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-[#5B6B63]">
                        {o.items.length} items · Total ₹{o.total}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
