"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Flame,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/product/ProductCard";
import CategoryIcon from "@/components/ui/CategoryIcon";
import Button from "@/components/ui/Button";
import { EASE_SMOOTH, fadeInUp, staggerFast } from "@/lib/animations";

const TRENDING = [
  "Alphonso Mango",
  "A2 Milk",
  "Sourdough",
  "Paneer",
  "Avocado",
  "Forest Honey",
];

function highlightMatch(text, query) {
  if (!query.trim()) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark
        key={i}
        className="bg-[#E8F7EE] text-[#1B8A4A] font-semibold rounded px-0.5"
      >
        {part}
      </mark>
    ) : (
      part
    )
  );
}

function SearchInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";

  const {
    products,
    categories,
    recentSearches,
    addRecentSearch,
    removeRecentSearch,
  } = useStore();

  const [query, setQuery] = useState(initialQ);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (initialQ) setQuery(initialQ);
  }, [initialQ]);

  const activeProducts = useMemo(
    () => products.filter((p) => p.isActive !== false),
    [products]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return activeProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categorySlug.replace("-", " ").includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [activeProducts, query]);

  const submitTerm = (term) => {
    setQuery(term);
    addRecentSearch(term);
  };

  return (
    <div className="min-h-dvh bg-[#FAFAF5]">
      {/* Sticky full-width search bar */}
      <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-xl border-b border-[#E5EDE8]">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            type="button"
            aria-label="Go back"
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full bg-[#F3F7F4] hover:bg-[#E8F7EE] flex items-center justify-center text-[#1F2D26] shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (query.trim()) addRecentSearch(query);
            }}
            className="relative flex-1"
          >
            <Search className="w-4 h-4 text-[#22A559] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for milk, tomatoes, atta, mango…"
              className="w-full h-11 pl-11 pr-10 rounded-full bg-[#F5F9F6] border border-[#22A559]/50 focus:bg-white focus:border-[#22A559] focus:ring-2 focus:ring-[#22A559]/25 focus:outline-none text-sm text-[#1F2D26] caret-[#22A559]"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#5B6B63] hover:text-[#1F2D26] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-8">
        {!query.trim() ? (
          <>
            {/* Recent searches */}
            {recentSearches.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-heading text-sm font-bold text-[#5B6B63] uppercase tracking-wide">
                  Recent Searches
                </h2>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((term) => (
                    <div
                      key={term}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E5EDE8] pl-3.5 pr-2 py-1.5 text-xs font-medium text-[#1F2D26]"
                    >
                      <button
                        type="button"
                        onClick={() => submitTerm(term)}
                        className="hover:text-[#22A559] cursor-pointer"
                      >
                        {term}
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${term}`}
                        onClick={() => removeRecentSearch(term)}
                        className="p-0.5 rounded-full hover:bg-[#F3F7F4] text-[#5B6B63] cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Trending now */}
            <section className="space-y-3">
              <h2 className="font-heading text-sm font-bold text-[#5B6B63] uppercase tracking-wide flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#FF8A3D]" />
                Trending Now
              </h2>
              <div className="flex flex-wrap gap-2">
                {TRENDING.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => submitTerm(term)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1E6] hover:bg-[#FFE3CC] text-[#D96014] px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>{term}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Browse categories */}
            <section className="space-y-3">
              <h2 className="font-heading text-sm font-bold text-[#5B6B63] uppercase tracking-wide">
                Browse Categories
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/category/${cat.slug}`}
                    className="bg-white rounded-2xl p-3.5 border border-[#E5EDE8] flex items-center gap-3 hover:shadow-card transition-shadow"
                  >
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: cat.tint, color: cat.accent }}
                    >
                      <CategoryIcon name={cat.icon} className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-semibold text-[#1F2D26]">
                      {cat.name}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </>
        ) : results.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[24px] p-10 text-center border border-[#E5EDE8] shadow-card flex flex-col items-center"
          >
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/images/illustrations/empty-search.svg"
                alt="Not found"
                width={170}
                height={155}
              />
            </motion.div>
            <h2 className="font-heading text-lg font-bold text-[#1F2D26] mt-3">
              We couldn&apos;t find &ldquo;{query}&rdquo;
            </h2>
            <p className="text-sm text-[#5B6B63] mt-1 max-w-sm">
              Want to request this item? Message our local store team on WhatsApp and we&apos;ll source it for tomorrow&apos;s crate!
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-5">
              <a
                href={`https://wa.me/919876500100?text=${encodeURIComponent(
                  `Hi FreshCart, could you stock ${query}?`
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <Button>
                  <MessageCircle className="w-4 h-4" />
                  <span>Request on WhatsApp</span>
                </Button>
              </a>
              <Button variant="outline" onClick={() => setQuery("")}>
                Clear search
              </Button>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {/* Live highlighted suggestions strip */}
            <motion.div
              variants={staggerFast}
              initial="hidden"
              animate="visible"
              className="bg-white rounded-[24px] border border-[#E5EDE8] divide-y divide-[#E5EDE8]/70 overflow-hidden shadow-card"
            >
              {results.slice(0, 4).map((p) => (
                <motion.div key={p.id} variants={fadeInUp}>
                  <Link
                    href={`/product/${p.slug}`}
                    onClick={() => addRecentSearch(p.name)}
                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#FAFAF5] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-10 h-10 rounded-xl bg-[#E8F7EE]/60 flex items-center justify-center p-1 shrink-0">
                        <Image
                          src={p.image}
                          alt={p.name}
                          width={34}
                          height={34}
                          className="object-contain"
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#1F2D26] truncate">
                          {highlightMatch(p.name, query)}
                        </p>
                        <p className="text-xs text-[#5B6B63] capitalize">
                          {p.categorySlug.replace("-", " ")}
                        </p>
                      </div>
                    </div>
                    <span className="font-heading text-sm font-bold text-[#1F2D26]">
                      ₹{p.units[0].price}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            {/* Full results grid */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#5B6B63]">
                {results.length} matching products
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                {results.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-5xl mx-auto p-6 text-sm text-[#5B6B63]">
          Loading search…
        </div>
      }
    >
      <SearchInner />
    </Suspense>
  );
}
