"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  Leaf,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingBasket,
  Users,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { EASE_SMOOTH, SPRING_TAP } from "@/lib/animations";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: Package },
  { href: "/admin/products", label: "Products", icon: ShoppingBasket },
  { href: "/admin/categories", label: "Categories", icon: FolderKanban },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const { orders, products } = useStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const pendingOrdersCount = orders.filter(
    (o) => o.status === "Placed" || o.status === "Confirmed"
  ).length;
  const lowStockCount = products.filter((p) => p.stock <= 10).length;
  const notifCount = pendingOrdersCount + lowStockCount;

  const isActive = (href) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  const renderNavLinks = (onSelect) => (
    <nav className="space-y-1">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onSelect}
            className={`relative flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-colors ${
              active
                ? "text-[#1B8A4A]"
                : "text-[#5B6B63] hover:text-[#1F2D26] hover:bg-[#FAFAF5]"
            }`}
          >
            {active && (
              <motion.span
                layoutId="admin-sidebar-pill"
                transition={SPRING_TAP}
                className="absolute inset-0 rounded-2xl bg-[#E8F7EE]"
              />
            )}
            <span className="relative z-10 flex items-center gap-3">
              <Icon className="w-4 h-4" strokeWidth={1.9} />
              <span>{item.label}</span>
            </span>
            {item.href === "/admin/orders" && pendingOrdersCount > 0 && (
              <span className="relative z-10 rounded-full bg-accent-btn text-white text-xs font-bold px-2 py-0.5">
                {pendingOrdersCount}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-dvh bg-bg text-ink flex">
      {/* Desktop 260px White Sidebar */}
      <aside className="hidden lg:flex flex-col w-[260px] shrink-0 bg-card border-r border-line p-5 sticky top-0 h-dvh justify-between">
        <div className="space-y-6">
          <Link href="/admin" className="flex items-center gap-2.5 px-2">
            <span className="w-9 h-9 rounded-2xl bg-primary-soft text-primary-btn flex items-center justify-center">
              <Leaf className="w-5 h-5" />
            </span>
            <div>
              <span className="font-heading text-lg font-bold text-ink block leading-none">
                Fresh<span className="text-primary-btn">Cart</span>
              </span>
              <span className="text-xs font-semibold text-muted">
                Store Console
              </span>
            </div>
          </Link>

          {renderNavLinks()}
        </div>

        <Link
          href="/"
          className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#FAFAF5] border border-[#E5EDE8] text-xs font-semibold text-[#1F2D26] hover:bg-[#E8F7EE] hover:text-[#1B8A4A] transition-colors"
        >
          <span>View Storefront</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-[#E5EDE8] px-4 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <button
              type="button"
              aria-label="Open admin menu"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden w-10 h-10 rounded-full hover:bg-[#F3F7F4] flex items-center justify-center cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search orders…"
                aria-label="Search admin"
                className="w-full h-10 pl-10 pr-4 rounded-full bg-[#F5F9F6] border border-line text-xs text-ink focus:outline-none focus:bg-white focus:border-primary-btn"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 relative">
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => setNotifOpen((v) => !v)}
              className="relative w-10 h-10 rounded-full bg-bg border border-line flex items-center justify-center text-ink hover:bg-primary-soft cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {notifCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-accent-btn text-white text-xs font-bold flex items-center justify-center">
                  {notifCount}
                </span>
              )}
            </button>

            <Link
              href="/account"
              className="h-10 pl-2 pr-3.5 rounded-full bg-primary-soft text-primary-dark text-xs font-bold inline-flex items-center gap-2"
            >
              <span className="w-6 h-6 rounded-full bg-primary-btn text-white flex items-center justify-center text-xs">
                A
              </span>
              <span className="hidden sm:inline">Admin</span>
            </Link>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  className="absolute right-0 top-12 w-72 bg-white rounded-2xl border border-[#E5EDE8] shadow-card-hover p-4 space-y-2.5 z-50"
                >
                  <p className="font-heading text-xs font-bold text-[#1F2D26]">
                    Store Alerts
                  </p>
                  <Link
                    href="/admin/orders"
                    onClick={() => setNotifOpen(false)}
                    className="block rounded-xl bg-[#E8F7EE]/70 p-2.5 text-xs text-[#1B8A4A]"
                  >
                    <strong>{pendingOrdersCount}</strong> orders awaiting dispatch
                  </Link>
                  <Link
                    href="/admin/products"
                    onClick={() => setNotifOpen(false)}
                    className="block rounded-xl bg-[#FFF1E6] p-2.5 text-xs text-[#D96014]"
                  >
                    <strong>{lowStockCount}</strong> items running low on stock
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        {/* Page Content (initial={false} prevents blank flash on initial paint) */}
        <motion.div
          key={pathname}
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE_SMOOTH }}
          className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-10 max-w-7xl w-full mx-auto"
        >
          {children}
        </motion.div>
      </div>

      {/* Mobile Slide-in Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-[#1F2D26]/25 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28, ease: EASE_SMOOTH }}
              className="relative w-72 h-full bg-white p-5 flex flex-col justify-between shadow-2xl"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-lg font-bold text-[#1F2D26]">
                    Fresh<span className="text-[#22A559]">Cart</span> Admin
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="p-2 rounded-full hover:bg-[#F3F7F4]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {renderNavLinks(() => setDrawerOpen(false))}
              </div>
              <Link
                href="/"
                className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#FAFAF5] border border-[#E5EDE8] text-xs font-semibold"
              >
                <span>Back to Storefront</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Admin Bottom Tab Bar */}
      <nav
        aria-label="Admin mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-xl border-t border-[#E5EDE8] pb-safe"
      >
        <div className="grid grid-cols-4 px-2 py-2">
          {[
            { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
            { href: "/admin/orders", label: "Orders", icon: Package },
            { href: "/admin/products", label: "Products", icon: ShoppingBasket },
            { href: "/admin/settings", label: "More", icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center py-1 rounded-xl ${
                  active ? "text-[#22A559]" : "text-[#5B6B63]"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-semibold mt-0.5">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
