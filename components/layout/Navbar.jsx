"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Leaf,
  Lock,
  MapPin,
  Search,
  ShoppingBag,
  User,
  ShieldCheck,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import CategoryIcon from "@/components/ui/CategoryIcon";
import { EASE_SMOOTH, SPRING_TAP } from "@/lib/animations";

const ROTATING_PLACEHOLDERS = [
  "Search for A2 milk…",
  "Search for chakki atta…",
  "Search for vine tomatoes…",
  "Search for sourdough bread…",
  "Search for alphonso mango…",
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    categories,
    selectedPincode,
    pincodeStatus,
    checkPincode,
    cartSummary,
    cartBumpKey,
    setIsCartOpen,
    user,
    settings,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState(selectedPincode || "160055");

  const isCheckout = pathname.startsWith("/checkout");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % ROTATING_PLACEHOLDERS.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setPinInput(selectedPincode || "160055");
  }, [selectedPincode]);

  useEffect(() => {
    if (!pinModalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPinModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pinModalOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  if (isCheckout) {
    return (
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-line">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-2xl bg-primary-soft flex items-center justify-center text-primary-btn">
              <Leaf className="w-5 h-5" strokeWidth={2} />
            </span>
            <span className="font-heading text-xl font-bold text-ink">
              Fresh<span className="text-primary-btn">Cart</span>
            </span>
          </Link>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft text-primary-dark px-3.5 py-1.5 text-xs font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>Secure checkout</span>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        className={`sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-line transition-all duration-200 ${
          scrolled ? "shadow-[0_6px_24px_rgba(34,165,89,0.08)]" : ""
        }`}
      >
        {/* Desktop & Tablet Header */}
        <div
          className={`hidden md:flex max-w-7xl mx-auto px-4 lg:px-8 items-center justify-between gap-4 transition-all duration-200 ${
            scrolled ? "h-[60px]" : "h-[72px]"
          }`}
        >
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span className="w-10 h-10 rounded-2xl bg-primary-soft flex items-center justify-center text-primary-btn">
              <Leaf className="w-5 h-5" strokeWidth={2} />
            </span>
            <span className="font-heading text-xl font-bold text-ink tracking-tight">
              Fresh<span className="text-primary-btn">Cart</span>
            </span>
          </Link>

          <form
            onSubmit={handleSearchSubmit}
            className={`relative flex-1 min-w-[180px] transition-all duration-200 ${
              searchFocused ? "max-w-xl" : "max-w-md"
            }`}
          >
            <Search
              className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.9}
            />
            <input
              type="search"
              value={searchTerm}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={ROTATING_PLACEHOLDERS[placeholderIdx]}
              aria-label="Search groceries"
              className={`w-full h-11 pl-11 pr-4 rounded-full bg-[#F5F9F6] text-sm text-ink placeholder:text-muted border transition-all focus:outline-none ${
                searchFocused
                  ? "bg-white border-primary-btn ring-2 ring-primary/25"
                  : "border-line hover:border-[#C8DDD0]"
              }`}
            />
          </form>

          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setPinModalOpen(true)}
              className="h-10 px-3.5 rounded-full bg-primary-soft hover:bg-[#D8F1E2] text-primary-dark text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-primary-btn" />
              <span>Mohali {selectedPincode}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </motion.button>

            {user?.role === "admin" && (
              <Link
                href="/admin"
                className="h-10 px-3.5 rounded-full bg-accent-soft text-accent-dark text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#FFE4CF] transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>
            )}

            <Link
              href={user ? "/account" : "/login"}
              className="h-10 px-3.5 rounded-full border border-line bg-white hover:bg-[#F5F9F6] text-ink text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <User className="w-4 h-4 text-primary-btn" strokeWidth={1.8} />
              <span>{user ? user.name.split(" ")[0] : "Login"}</span>
            </Link>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setIsCartOpen(true)}
              aria-label="Open cart"
              className="relative h-10 px-4 rounded-full bg-primary-btn hover:bg-primary-dark text-white text-xs font-semibold inline-flex items-center gap-2 shadow-[0_4px_14px_rgba(23,130,68,0.25)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={2} />
              <span>Cart</span>
              {cartSummary.itemCount > 0 && (
                <motion.span
                  key={cartBumpKey}
                  initial={{ scale: 1.3 }}
                  animate={{ scale: 1 }}
                  transition={SPRING_TAP}
                  className="min-w-[20px] h-5 px-1.5 rounded-full bg-accent-btn text-white text-xs font-bold flex items-center justify-center"
                >
                  {cartSummary.itemCount}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>

        {/* Desktop Categories Row + Hover Mega Menu (uses short labels on lg so all 8 fit cleanly at 1024/1440px) */}
        <div
          className="hidden md:block border-t border-line/70 bg-white/60 relative"
          onMouseLeave={() => setMegaOpen(false)}
        >
          <div className="max-w-7xl mx-auto px-4 lg:px-8 h-11 flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((v) => !v)}
              className="shrink-0 h-8 px-3 rounded-full bg-primary-soft text-primary-dark text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <span>All Categories</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <Link
              href="/products"
              className={`shrink-0 h-8 px-2.5 rounded-full text-xs font-medium inline-flex items-center transition-colors ${
                pathname === "/products"
                  ? "bg-primary-btn text-white"
                  : "text-muted hover:text-ink hover:bg-[#F3F7F4]"
              }`}
            >
              Shop All
            </Link>
            {categories.map((cat) => {
              const active = pathname === `/category/${cat.slug}`;
              return (
                <Link
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  onMouseEnter={() => setMegaOpen(true)}
                  className={`shrink-0 h-8 px-2.5 rounded-full text-xs font-medium inline-flex items-center gap-1 transition-colors whitespace-nowrap ${
                    active
                      ? "bg-primary-btn text-white"
                      : "text-muted hover:text-ink hover:bg-[#F3F7F4]"
                  }`}
                >
                  <CategoryIcon name={cat.icon} className="w-3.5 h-3.5" />
                  <span>{cat.shortName || cat.name}</span>
                </Link>
              );
            })}
          </div>

          <AnimatePresence>
            {megaOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.99 }}
                transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                className="absolute left-0 right-0 top-full bg-white/95 backdrop-blur-xl border-b border-line shadow-[0_20px_40px_rgba(31,45,38,0.08)] py-5 z-50"
              >
                <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-4 gap-3">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/category/${cat.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="flex items-center gap-3 p-3 rounded-2xl hover:bg-bg transition-colors group"
                    >
                      <span
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                        style={{ backgroundColor: cat.tint, color: cat.accent }}
                      >
                        <CategoryIcon name={cat.icon} className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink group-hover:text-primary-btn">
                          {cat.name}
                        </p>
                        <p className="text-xs text-muted line-clamp-1">
                          {cat.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Compact Top Bar + Sticky Search */}
        <div className="md:hidden px-4 pt-2 pb-2 space-y-2">
          <AnimatePresence initial={false}>
            {!scrolled && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Link
                    href="/"
                    aria-label="FreshCart Home"
                    className="w-9 h-9 rounded-xl bg-primary-soft flex items-center justify-center text-primary-btn shrink-0"
                  >
                    <Leaf className="w-4 h-4" strokeWidth={2.1} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setPinModalOpen(true)}
                    className="flex items-center gap-1 min-w-0 min-h-[40px] text-left cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5 text-primary-btn shrink-0" />
                    <span className="text-xs font-semibold text-ink truncate">
                      Delivering to {selectedPincode}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-muted shrink-0" />
                  </button>
                </div>
                <Link
                  href={user ? "/account" : "/login"}
                  aria-label="Account"
                  className="w-10 h-10 rounded-full bg-primary-soft text-primary-dark flex items-center justify-center shrink-0"
                >
                  <User className="w-4 h-4" strokeWidth={1.9} />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          <Link
            href="/search"
            className="flex items-center gap-2.5 h-10 px-4 rounded-full bg-primary-soft/85 text-muted text-sm"
          >
            <Search className="w-4 h-4 text-primary-btn" strokeWidth={2} />
            <span className="truncate">{ROTATING_PLACEHOLDERS[placeholderIdx]}</span>
          </Link>
        </div>
      </motion.header>

      {/* Pincode Picker Modal */}
      <AnimatePresence>
        {pinModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Check delivery area"
            className="fixed inset-0 z-[80] bg-ink/25 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setPinModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: EASE_SMOOTH }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-card rounded-[24px] p-6 shadow-card-hover border border-line"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-ink">
                    Check delivery area
                  </h3>
                  <p className="text-xs text-muted">
                    30-minute neighborhood delivery across Mohali & Chandigarh
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPinModalOpen(false)}
                  aria-label="Close"
                  className="w-10 h-10 rounded-full hover:bg-[#F3F7F4] flex items-center justify-center text-muted cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (checkPincode(pinInput)) {
                    setPinModalOpen(false);
                  }
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter 6-digit pincode"
                  aria-label="6-digit delivery pincode"
                  className="flex-1 h-11 px-4 rounded-2xl border border-line focus:border-primary-btn focus:ring-2 focus:ring-primary/25 focus:outline-none text-sm"
                />
                <button
                  type="submit"
                  className="h-11 px-5 rounded-full bg-primary-btn hover:bg-primary-dark text-white text-sm font-semibold cursor-pointer"
                >
                  Check
                </button>
              </form>

              {pincodeStatus.checked && !pincodeStatus.valid && (
                <p className="mt-2.5 text-xs font-medium text-danger">
                  {pincodeStatus.error}
                </p>
              )}

              <div className="mt-4">
                <p className="text-xs font-semibold text-muted mb-2">
                  Active service pincodes
                </p>
                <div className="flex flex-wrap gap-2">
                  {settings.pincodes.map((pin) => (
                    <button
                      key={pin.code}
                      type="button"
                      onClick={() => {
                        setPinInput(pin.code);
                        checkPincode(pin.code);
                        setPinModalOpen(false);
                      }}
                      className={`px-3 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        selectedPincode === pin.code
                          ? "bg-primary-soft border-primary-btn text-primary-dark"
                          : "bg-bg border-line text-ink hover:bg-primary-soft/50"
                      }`}
                    >
                      {pin.code} · {pin.area.split("/")[0].trim()}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
