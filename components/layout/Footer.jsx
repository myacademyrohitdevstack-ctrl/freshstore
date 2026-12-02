"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Clock,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { fadeInUp, scrollViewport } from "@/lib/animations";

const FOOTER_GROUPS = [
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
  {
    title: "Shop",
    links: [
      { label: "All Groceries", href: "/products" },
      { label: "Fresh Vegetables", href: "/category/fresh-vegetables" },
      { label: "Seasonal Fruits", href: "/category/seasonal-fruits" },
      { label: "Dairy & Eggs", href: "/category/dairy-eggs" },
      { label: "Bakery & Breads", href: "/category/bakery-breads" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "My Orders", href: "/orders" },
      { label: "Saved Account", href: "/account" },
      { label: "Search Store", href: "/search" },
      { label: "Admin Console", href: "/admin" },
    ],
  },
];

export default function Footer() {
  const { settings } = useStore();
  const [openCol, setOpenCol] = useState("About");

  return (
    <footer className="bg-[#E8F7EE] border-t border-[#D3ECDD] mt-16 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          className="grid grid-cols-1 md:grid-cols-4 gap-8"
        >
          {/* Brand & Contact column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-[#22A559] shadow-sm">
                <Leaf className="w-5 h-5" strokeWidth={2} />
              </span>
              <span className="font-heading text-xl font-bold text-[#1F2D26]">
                Fresh<span className="text-[#22A559]">Cart</span>
              </span>
            </Link>
            <p className="text-sm text-[#5B6B63] leading-relaxed">
              {settings.tagline}
            </p>
            <div className="space-y-2 text-xs text-[#5B6B63]">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#22A559] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#22A559] shrink-0" />
                <span>
                  Open daily {settings.openTime} – {settings.closeTime}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#22A559] shrink-0" />
                <span>{settings.phone}</span>
              </p>
            </div>
            <a
              href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#1B8A4A] px-4 py-2 text-xs font-semibold shadow-sm hover:bg-[#22A559] hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* 3 Link columns (desktop grid, mobile accordion) */}
          {FOOTER_GROUPS.map((group) => {
            const isOpen = openCol === group.title;
            return (
              <div
                key={group.title}
                className="border-b md:border-none border-[#CEE7D8] pb-3 md:pb-0"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenCol(isOpen ? "" : group.title)
                  }
                  className="w-full flex items-center justify-between md:cursor-default text-left py-1.5 md:py-0"
                >
                  <h4 className="font-heading text-sm font-bold text-[#1F2D26]">
                    {group.title}
                  </h4>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5B6B63] md:hidden transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <ul
                  className={`mt-2.5 space-y-2 ${
                    isOpen ? "block" : "hidden md:block"
                  }`}
                >
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#5B6B63] hover:text-[#1B8A4A] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </motion.div>

        {/* Bottom strip */}
        <div className="mt-10 pt-6 border-t border-[#CEE7D8] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5B6B63]">
          <p>© {new Date().getFullYear()} FreshCart Neighborhood Grocers. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-white text-[#1F2D26] font-semibold">
              UPI
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white text-[#1F2D26] font-semibold">
              Cash on Delivery
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white text-[#5B6B63] font-medium">
              Cards Soon
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
