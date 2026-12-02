"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Search } from "lucide-react";

const FAQS = [
  {
    q: "How fast does FreshCart deliver?",
    a: "Express orders arrive in 25–30 minutes across our active Mohali and Chandigarh pincodes. You can also schedule a 1-hour morning or evening slot.",
  },
  {
    q: "How do I qualify for free delivery?",
    a: "Orders above ₹399 enjoy free delivery automatically. Below ₹399, a small ₹25 neighborhood delivery fee applies.",
  },
  {
    q: "What if a fruit or vegetable isn't up to the mark?",
    a: "Just tap 'Need help' in Order Tracking or message us on WhatsApp within 24 hours. We offer an instant replacement or full refund—no questions asked.",
  },
  {
    q: "Which payment methods are supported?",
    a: "You can pay via UPI on Delivery (GPay, PhonePe, Paytm) or Cash on Delivery right at your doorstep. Online card payments via Razorpay are coming soon.",
  },
  {
    q: "Can I cancel my order after placing it?",
    a: "Yes, orders can be cancelled anytime before our store finishes packing your items. The Cancel button appears directly on your live Order Tracking page.",
  },
];

export default function FaqPage() {
  const [query, setQuery] = useState("");
  const [openIdx, setOpenIdx] = useState(0);

  const filtered = FAQS.filter(
    (item) =>
      item.q.toLowerCase().includes(query.toLowerCase()) ||
      item.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 pb-24 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="font-heading text-3xl font-bold text-[#1F2D26]">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-[#5B6B63]">
          Quick answers about delivery slots, freshness guarantee, and payments.
        </p>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-[#5B6B63] absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions…"
          className="w-full h-12 pl-11 pr-4 rounded-full bg-white border border-[#E5EDE8] text-sm focus:outline-none focus:border-[#22A559] focus:ring-2 focus:ring-[#22A559]/25"
        />
      </div>

      <div className="space-y-3">
        {filtered.map((item, idx) => {
          const open = openIdx === idx;
          return (
            <div
              key={item.q}
              className="bg-white rounded-[22px] border border-[#E5EDE8] shadow-card overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(open ? -1 : idx)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="font-heading text-sm sm:text-base font-bold text-[#1F2D26]">
                  {item.q}
                </span>
                <motion.span
                  animate={{ rotate: open ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-8 h-8 rounded-full bg-[#E8F7EE] text-[#22A559] flex items-center justify-center shrink-0"
                >
                  <Plus className="w-4 h-4" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden px-5 pb-4 text-sm text-[#5B6B63] leading-relaxed"
                  >
                    {item.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
