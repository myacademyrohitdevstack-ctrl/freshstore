"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpDown,
  Filter,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/product/ProductCard";
import CategoryIcon from "@/components/ui/CategoryIcon";
import Button from "@/components/ui/Button";
import SelectPill from "@/components/ui/SelectPill";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import { EASE_SMOOTH, sheetBottom, SPRING_TAP } from "@/lib/animations";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "discount", label: "Biggest Discount" },
  { value: "rating", label: "Top Rated" },
];

export default function ProductListingView({ initialCategorySlug = "all" }) {
  const { categories, products, hydrated } = useStore();

  const [selectedCategory, setSelectedCategory] = useState(initialCategorySlug);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  useEffect(() => {
    if (!filterSheetOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setFilterSheetOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filterSheetOpen]);

  const activeCategoryObj = categories.find(
    (c) => c.slug === selectedCategory
  );

  const activeProducts = useMemo(
    () => products.filter((p) => p.isActive !== false),
    [products]
  );

  const brands = useMemo(() => {
    const set = new Set(activeProducts.map((p) => p.brand).filter(Boolean));
    return ["all", ...Array.from(set)];
  }, [activeProducts]);

  const filteredProducts = useMemo(() => {
    let list = activeProducts.filter((p) => {
      if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) {
        return false;
      }
      const basePrice = p.units?.[0]?.price ?? 0;
      if (basePrice > maxPrice) return false;
      if (inStockOnly && !p.inStock) return false;
      if (selectedBrand !== "all" && p.brand !== selectedBrand) return false;
      return true;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort(
        (a, b) => (a.units?.[0]?.price || 0) - (b.units?.[0]?.price || 0)
      );
    } else if (sortBy === "price-desc") {
      list = [...list].sort(
        (a, b) => (b.units?.[0]?.price || 0) - (a.units?.[0]?.price || 0)
      );
    } else if (sortBy === "rating") {
      list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === "discount") {
      const disc = (p) => {
        const u = p.units?.[0];
        if (!u || !u.mrp) return 0;
        return (u.mrp - u.price) / u.mrp;
      };
      list = [...list].sort((a, b) => disc(b) - disc(a));
    }

    return list;
  }, [activeProducts, selectedCategory, maxPrice, inStockOnly, selectedBrand, sortBy]);

  const clearFilters = () => {
    setSelectedCategory("all");
    setMaxPrice(1000);
    setInStockOnly(false);
    setSelectedBrand("all");
    setSortBy("featured");
  };

  const renderFilterControls = () => (
    <div className="space-y-6">
      {/* Category filter */}
      <div>
        <h3 className="font-heading text-sm font-bold text-[#1F2D26] mb-3">
          Category
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "bg-primary-btn text-white"
                : "bg-[#F3F7F4] text-muted hover:text-ink"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat.slug
                  ? "bg-primary-btn text-white"
                  : "bg-[#F3F7F4] text-muted hover:text-ink"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price range slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-heading text-sm font-bold text-ink">
            Max Price
          </h3>
          <span className="text-xs font-bold text-primary-btn">Up to ₹{maxPrice}</span>
        </div>
        <input
          type="range"
          min={40}
          max={1000}
          step={20}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price filter"
          className="w-full accent-primary-btn cursor-pointer"
        />
        <div className="flex justify-between text-xs text-muted mt-1">
          <span>₹40</span>
          <span>₹1,000</span>
        </div>
      </div>

      {/* Availability */}
      <div className="flex items-center justify-between">
        <span className="font-heading text-sm font-bold text-[#1F2D26]">
          In stock only
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={inStockOnly}
          onClick={() => setInStockOnly((v) => !v)}
          className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
            inStockOnly ? "bg-[#22A559]" : "bg-[#DCE6E0]"
          }`}
        >
          <motion.span
            layout
            transition={SPRING_TAP}
            className={`block w-5 h-5 rounded-full bg-white shadow-xs ${
              inStockOnly ? "ml-auto" : ""
            }`}
          />
        </button>
      </div>

      {/* Brand */}
      <div>
        <h3 className="font-heading text-sm font-bold text-[#1F2D26] mb-2.5">
          Brand
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => setSelectedBrand(brand)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                selectedBrand === brand
                  ? "bg-[#E8F7EE] border-[#22A559] text-[#1B8A4A] font-semibold"
                  : "bg-white border-[#E5EDE8] text-[#5B6B63] hover:text-[#1F2D26]"
              }`}
            >
              {brand === "all" ? "All brands" : brand}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={clearFilters}
        className="text-xs font-semibold text-[#E5484D] hover:underline cursor-pointer"
      >
        Reset all filters
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 space-y-6">
      {/* Slim tinted category header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_SMOOTH }}
        style={{ backgroundColor: activeCategoryObj?.tint || "#E8F7EE" }}
        className="rounded-[24px] p-5 sm:p-7 flex items-center justify-between gap-4 border border-[#E5EDE8]/80"
      >
        <div className="flex items-center gap-4">
          <span
            className="w-13 h-13 rounded-2xl bg-white shadow-xs flex items-center justify-center shrink-0"
            style={{ color: activeCategoryObj?.accent || "#22A559" }}
          >
            <CategoryIcon
              name={activeCategoryObj?.icon || "Carrot"}
              className="w-6 h-6"
            />
          </span>
          <div>
            <h1 className="font-heading text-[22px] sm:text-[32px] font-bold text-[#1F2D26] leading-tight">
              {activeCategoryObj ? activeCategoryObj.name : "All Fresh Groceries"}
            </h1>
            <p className="text-xs sm:text-sm text-[#5B6B63] mt-0.5">
              {activeCategoryObj
                ? activeCategoryObj.description
                : "Hand-picked fruits, veggies, dairy, bakery & daily essentials"}
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#1B8A4A] shadow-xs">
          {filteredProducts.length} items
        </span>
      </motion.div>

      {/* Mobile sticky category chips + Filter/Sort bar (flush below sticky search bar) */}
      <div className="lg:hidden sticky top-[55px] z-30 bg-bg/95 backdrop-blur-md py-2.5 -mx-4 px-4 space-y-2.5 border-b border-line/80 shadow-[0_4px_12px_rgba(31,45,38,0.04)]">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[{ slug: "all", name: "All" }, ...categories].map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className="relative shrink-0 h-10 px-4 rounded-full text-xs font-semibold cursor-pointer"
              >
                {active && (
                  <motion.span
                    layoutId="listing-cat-pill"
                    transition={SPRING_TAP}
                    className="absolute inset-0 rounded-full bg-primary-btn"
                  />
                )}
                <span
                  className={`relative z-10 ${
                    active ? "text-white" : "text-muted"
                  }`}
                >
                  {cat.shortName || cat.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setFilterSheetOpen(true)}
            className="h-10 px-4 rounded-full bg-card border border-line text-xs font-semibold text-ink inline-flex items-center gap-1.5 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-primary-btn" />
            <span>Filters</span>
          </button>

          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-muted" />
            <SelectPill
              value={sortBy}
              onChange={setSortBy}
              options={SORT_OPTIONS}
              ariaLabel="Sort products"
            />
          </div>
        </div>
      </div>

      {/* Desktop 2-col layout: sticky sidebar + 4-col grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="hidden lg:block lg:col-span-3 sticky top-32 bg-card rounded-[24px] p-5 border border-line shadow-card">
          <div className="flex items-center gap-2 pb-3 mb-4 border-b border-line">
            <Filter className="w-4 h-4 text-primary-btn" />
            <h2 className="font-heading text-base font-bold text-ink">
              Filters
            </h2>
          </div>
          {renderFilterControls()}
        </aside>

        <div className="lg:col-span-9 space-y-4">
          {/* Desktop top count + sort */}
          <div className="hidden lg:flex items-center justify-between bg-card rounded-2xl px-4 py-3 border border-line">
            <p className="text-sm text-muted">
              Showing{" "}
              <strong className="text-ink">
                {filteredProducts.length}
              </strong>{" "}
              fresh items
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-muted">Sort by:</span>
              <SelectPill
                value={sortBy}
                onChange={setSortBy}
                options={SORT_OPTIONS}
                ariaLabel="Sort products"
              />
            </div>
          </div>

          {/* Product Grid */}
          {!hydrated ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
              {Array.from({ length: 8 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[24px] p-10 text-center border border-[#E5EDE8] shadow-card flex flex-col items-center"
            >
              <Image
                src="/images/illustrations/empty-search.svg"
                alt="No items found"
                width={170}
                height={155}
              />
              <h3 className="font-heading text-lg font-bold text-[#1F2D26] mt-3">
                No items found. Try another filter
              </h3>
              <p className="text-sm text-[#5B6B63] mt-1">
                Adjust your price range or category selection to see more fresh picks.
              </p>
              <Button className="mt-5" onClick={clearFilters}>
                Clear filters
              </Button>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile Filter Bottom Sheet */}
      <AnimatePresence>
        {filterSheetOpen && (
          <div
            className="fixed inset-0 z-[75] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Filter groceries"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterSheetOpen(false)}
              className="absolute inset-0 bg-ink/25 backdrop-blur-xs"
            />
            <motion.div
              variants={sheetBottom}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute left-0 right-0 bottom-0 max-h-[85dvh] bg-card rounded-t-[28px] flex flex-col overflow-hidden shadow-2xl"
            >
              <div className="flex justify-center pt-2.5 pb-1 shrink-0">
                <span className="w-10 h-1.5 rounded-full bg-[#DCE6E0]" />
              </div>
              <div className="px-5 py-3 border-b border-line flex items-center justify-between shrink-0">
                <h3 className="font-heading text-base font-bold text-ink">
                  Filters
                </h3>
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setFilterSheetOpen(false)}
                  className="w-10 h-10 rounded-full hover:bg-[#F3F7F4] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 min-h-0 overflow-y-auto p-5 pb-8">
                {renderFilterControls()}
              </div>
              <div className="p-4 pb-safe border-t border-line bg-card shrink-0">
                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => setFilterSheetOpen(false)}
                >
                  Show {filteredProducts.length} items
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
