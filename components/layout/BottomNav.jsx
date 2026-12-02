"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Grid2x2,
  Home,
  Package,
  ShoppingBag,
  User,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { SPRING_TAP } from "@/lib/animations";

export default function BottomNav() {
  const pathname = usePathname();
  const { cartSummary, cartBumpKey, setIsCartOpen, user } = useStore();

  const items = [
    { href: "/", label: "Home", icon: Home, match: (p) => p === "/" },
    {
      href: "/products",
      label: "Categories",
      icon: Grid2x2,
      match: (p) => p.startsWith("/products") || p.startsWith("/category"),
    },
    {
      href: "#cart",
      label: "Cart",
      icon: ShoppingBag,
      isCart: true,
      match: () => false,
    },
    {
      href: "/orders",
      label: "Orders",
      icon: Package,
      match: (p) => p.startsWith("/orders"),
    },
    {
      href: user ? "/account" : "/login",
      label: "Account",
      icon: User,
      match: (p) => p.startsWith("/account") || p.startsWith("/login"),
    },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-xl border-t border-line rounded-t-[24px] shadow-[0_-8px_30px_rgba(31,45,38,0.06)] pb-safe"
    >
      <div className="grid grid-cols-5 items-end px-2 pt-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = item.match(pathname);

          if (item.isCart) {
            return (
              <div key="cart" className="relative flex flex-col items-center -mt-5">
                <AnimatePresence>
                  {cartBumpKey > 0 && (
                    <motion.span
                      key={`plus1-${cartBumpKey}`}
                      initial={{ opacity: 1, y: 0, scale: 0.9 }}
                      animate={{ opacity: 0, y: -26, scale: 1.05 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className="pointer-events-none absolute -top-5 text-xs font-bold text-primary-btn"
                    >
                      +1
                    </motion.span>
                  )}
                </AnimatePresence>

                <motion.button
                  key={`cart-btn-${cartBumpKey}`}
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  initial={cartBumpKey > 0 ? { scale: 1.14 } : false}
                  animate={{ scale: 1 }}
                  transition={SPRING_TAP}
                  onClick={() => setIsCartOpen(true)}
                  aria-label="Open cart"
                  className="relative w-13 h-13 rounded-full bg-primary-btn text-white shadow-[0_8px_20px_rgba(23,130,68,0.34)] flex items-center justify-center border-4 border-bg cursor-pointer"
                >
                  <Icon className="w-5 h-5" strokeWidth={2} />
                  {cartSummary.itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-accent-btn text-white text-xs font-bold flex items-center justify-center border-2 border-white">
                      {cartSummary.itemCount}
                    </span>
                  )}
                </motion.button>
                <span className="text-xs font-semibold text-primary-dark mt-0.5">
                  Cart
                </span>
              </div>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center justify-center py-1.5 min-h-[44px]"
            >
              {active && (
                <motion.span
                  layoutId="bottom-nav-pill"
                  transition={SPRING_TAP}
                  className="absolute inset-x-1.5 top-0.5 bottom-0.5 rounded-2xl bg-primary-soft"
                />
              )}
              <Icon
                className={`relative z-10 w-5 h-5 transition-colors ${
                  active ? "text-primary-btn" : "text-muted"
                }`}
                strokeWidth={active ? 2.1 : 1.75}
              />
              <span
                className={`relative z-10 text-xs mt-0.5 transition-colors ${
                  active
                    ? "font-semibold text-primary-dark"
                    : "font-medium text-muted"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
