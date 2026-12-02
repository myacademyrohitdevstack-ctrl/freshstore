"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Pencil,
  Plus,
  Search,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/product/ProductCard";
import Button from "@/components/ui/Button";
import FloatingInput from "@/components/ui/FloatingInput";
import SelectPill from "@/components/ui/SelectPill";
import { SPRING_TAP } from "@/lib/animations";

const PRESET_IMAGES = [
  "/images/products/tomatoes.svg",
  "/images/products/avocado.svg",
  "/images/products/mango.svg",
  "/images/products/milk.svg",
  "/images/products/sourdough.svg",
  "/images/products/honey.svg",
];

export default function AdminProductsPage() {
  const { products, categories, upsertProduct, deleteProduct } = useStore();
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (!modalOpen && !deleteTarget) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setModalOpen(false);
        setDeleteTarget(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen, deleteTarget]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (catFilter !== "all" && p.categorySlug !== catFilter) return false;
      if (stockFilter === "low" && p.stock > 12) return false;
      if (stockFilter === "out" && p.stock > 0) return false;
      if (
        search.trim() &&
        !p.name.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [products, catFilter, stockFilter, search]);

  const openAdd = () => {
    setForm({
      id: `prod-${Date.now()}`,
      slug: "",
      name: "",
      categorySlug: categories[0]?.slug || "fresh-vegetables",
      brand: "FreshCart Select",
      rating: 4.8,
      reviewCount: 12,
      unitLabel: "500 g",
      price: 60,
      mrp: 75,
      stock: 25,
      image: PRESET_IMAGES[0],
      description: "Fresh morning harvest curated for your neighborhood kitchen.",
      isActive: true,
    });
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setForm({
      ...p,
      unitLabel: p.units?.[0]?.label || "500 g",
      price: p.units?.[0]?.price || 60,
      mrp: p.units?.[0]?.mrp || 75,
    });
    setModalOpen(true);
  };

  const handleImageFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((f) => ({ ...f, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const slug =
      form.slug ||
      form.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    upsertProduct({
      id: form.id,
      slug,
      name: form.name.trim(),
      categorySlug: form.categorySlug,
      brand: form.brand || "FreshCart Select",
      rating: form.rating || 4.8,
      reviewCount: form.reviewCount || 12,
      units: [
        {
          label: form.unitLabel || "500 g",
          price: Number(form.price) || 0,
          mrp: Number(form.mrp) || Number(form.price) || 0,
        },
      ],
      image: form.image || PRESET_IMAGES[0],
      inStock: Number(form.stock) > 0,
      stock: Number(form.stock) || 0,
      isActive: form.isActive !== false,
      isBestSeller: form.isBestSeller || false,
      isFreshArrival: true,
      isDealOfDay: form.isDealOfDay || false,
      description: form.description,
      nutrition: form.nutrition || "Fresh natural produce.",
      storage: form.storage || "Keep cool and dry.",
    });
    setModalOpen(false);
  };

  const previewProduct = form
    ? {
        id: "preview",
        slug: "preview",
        name: form.name || "Organic Fresh Item",
        categorySlug: form.categorySlug,
        brand: form.brand || "FreshCart",
        rating: 4.8,
        reviewCount: 24,
        units: [
          {
            label: form.unitLabel || "500 g",
            price: Number(form.price) || 49,
            mrp: Number(form.mrp) || 65,
          },
        ],
        image: form.image || PRESET_IMAGES[0],
        inStock: Number(form.stock) > 0,
      }
    : null;

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-ink">
            Products ({products.length})
          </h1>
          <p className="text-xs text-muted">
            Edit stock inline, toggle visibility, or preview new items live
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-48">
            <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products…"
              aria-label="Search products"
              className="w-full h-10 pl-9 pr-3 rounded-full bg-card border border-line text-xs text-ink focus:outline-none focus:border-primary-btn"
            />
          </div>

          <SelectPill
            value={catFilter}
            onChange={setCatFilter}
            ariaLabel="Filter by category"
            options={[
              { value: "all", label: "All categories" },
              ...categories.map((c) => ({ value: c.slug, label: c.shortName || c.name })),
            ]}
          />

          <SelectPill
            value={stockFilter}
            onChange={setStockFilter}
            ariaLabel="Filter by stock"
            options={[
              { value: "all", label: "All stock" },
              { value: "low", label: "Low stock (≤ 12)" },
              { value: "out", label: "Out of stock" },
            ]}
          />

          <Button onClick={openAdd}>
            <Plus className="w-4 h-4" />
            <span>Add product</span>
          </Button>
        </div>
      </div>

      {/* Mobile Cards (prevents horizontal table overflow at 360px/390px) */}
      <div className="md:hidden space-y-3">
        {filtered.map((p) => {
          const dotColor =
            p.stock === 0
              ? "bg-danger"
              : p.stock <= 12
              ? "bg-accent"
              : "bg-primary";
          return (
            <div
              key={p.id}
              className="bg-card rounded-[22px] border border-line p-4 shadow-card space-y-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-2xl bg-[#F5FAF7] p-1.5 flex items-center justify-center shrink-0">
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-ink truncate">
                    {p.name}
                  </p>
                  <p className="text-xs text-muted capitalize">
                    {p.categorySlug.replace("-", " ")} · {p.units?.[0]?.label}
                  </p>
                </div>
                <span className="font-heading text-base font-bold text-ink">
                  ₹{p.units?.[0]?.price}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-line gap-3">
                <div className="inline-flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${dotColor}`} />
                  <span className="text-xs text-muted">Stock:</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={p.stock}
                    onChange={(e) => {
                      const val = Math.max(0, Number(e.target.value) || 0);
                      upsertProduct({
                        ...p,
                        stock: val,
                        inStock: val > 0,
                      });
                    }}
                    aria-label={`Stock for ${p.name}`}
                    className="w-16 h-9 px-2 rounded-xl border border-line text-xs font-semibold text-center"
                  />
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    role="switch"
                    aria-label={`Toggle ${p.name} active`}
                    aria-checked={p.isActive !== false}
                    onClick={() =>
                      upsertProduct({ ...p, isActive: p.isActive === false })
                    }
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                      p.isActive !== false ? "bg-primary-btn" : "bg-[#DCE6E0]"
                    }`}
                  >
                    <motion.span
                      layout
                      transition={SPRING_TAP}
                      className={`block w-5 h-5 rounded-full bg-white shadow-xs ${
                        p.isActive !== false ? "ml-auto" : ""
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    aria-label={`Edit ${p.name}`}
                    onClick={() => openEdit(p)}
                    className="w-10 h-10 rounded-full hover:bg-primary-soft text-primary-dark flex items-center justify-center cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${p.name}`}
                    onClick={() => setDeleteTarget(p)}
                    className="w-10 h-10 rounded-full hover:bg-[#FFF0F0] text-danger flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Product Table */}
      <div className="hidden md:block bg-card rounded-[24px] border border-line shadow-card overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-bg border-b border-line text-xs font-bold uppercase tracking-wider text-muted">
              <th className="py-3.5 px-5">Product</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Price</th>
              <th className="py-3.5 px-4">Stock</th>
              <th className="py-3.5 px-4">Active</th>
              <th className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/70 text-sm">
            {filtered.map((p) => {
              const dotColor =
                p.stock === 0
                  ? "bg-danger"
                  : p.stock <= 12
                  ? "bg-accent"
                  : "bg-primary";
              return (
                <tr key={p.id} className="hover:bg-bg/70">
                  <td className="py-3 px-5 flex items-center gap-3">
                    <span className="w-11 h-11 rounded-2xl bg-[#F5FAF7] p-1.5 flex items-center justify-center shrink-0">
                      <Image
                        src={p.image}
                        alt={p.name}
                        width={36}
                        height={36}
                        className="object-contain"
                      />
                    </span>
                    <div>
                      <p className="font-semibold text-ink">{p.name}</p>
                      <p className="text-xs text-muted">
                        {p.units?.[0]?.label}
                      </p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-muted capitalize">
                    {p.categorySlug.replace("-", " ")}
                  </td>
                  <td className="py-3 px-4 font-heading font-bold text-ink">
                    ₹{p.units?.[0]?.price}
                  </td>
                  <td className="py-3 px-4">
                    <div className="inline-flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${dotColor}`} />
                      <input
                        type="number"
                        min={0}
                        value={p.stock}
                        onChange={(e) => {
                          const val = Math.max(0, Number(e.target.value) || 0);
                          upsertProduct({
                            ...p,
                            stock: val,
                            inStock: val > 0,
                          });
                        }}
                        aria-label={`Stock for ${p.name}`}
                        className="w-16 h-9 px-2 rounded-xl border border-line text-xs font-semibold text-center focus:outline-none focus:border-primary-btn"
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      role="switch"
                      aria-label={`Toggle ${p.name} active`}
                      aria-checked={p.isActive !== false}
                      onClick={() =>
                        upsertProduct({ ...p, isActive: p.isActive === false })
                      }
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                        p.isActive !== false ? "bg-primary-btn" : "bg-[#DCE6E0]"
                      }`}
                    >
                      <motion.span
                        layout
                        transition={SPRING_TAP}
                        className={`block w-5 h-5 rounded-full bg-white shadow-xs ${
                          p.isActive !== false ? "ml-auto" : ""
                        }`}
                      />
                    </button>
                  </td>
                  <td className="py-3 px-5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={`Edit ${p.name}`}
                        onClick={() => openEdit(p)}
                        className="w-10 h-10 rounded-full hover:bg-primary-soft text-primary-dark flex items-center justify-center cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${p.name}`}
                        onClick={() => setDeleteTarget(p)}
                        className="w-10 h-10 rounded-full hover:bg-[#FFF0F0] text-danger flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 2-Column Add / Edit Modal with Live ProductCard Preview */}
      <AnimatePresence>
        {modalOpen && form && (
          <div
            className="fixed inset-0 z-[80] bg-ink/30 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Product editor"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-4xl bg-card rounded-[28px] border border-line shadow-2xl p-6 sm:p-8 my-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading text-xl font-bold text-ink">
                  {products.some((p) => p.id === form.id)
                    ? "Edit Product"
                    : "Add New Product"}
                </h2>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setModalOpen(false)}
                  className="w-10 h-10 rounded-full hover:bg-[#F3F7F4] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={handleSave}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-7 space-y-3.5">
                  <FloatingInput
                    id="p-name"
                    label="Product name"
                    value={form.name}
                    required
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-muted block mb-1">
                        Category
                      </label>
                      <select
                        value={form.categorySlug}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            categorySlug: e.target.value,
                          }))
                        }
                        className="w-full h-11 px-3 rounded-2xl border border-line text-sm leading-normal"
                      >
                        {categories.map((c) => (
                          <option key={c.id} value={c.slug}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <FloatingInput
                      id="p-unit"
                      label="Unit (e.g. 500 g)"
                      value={form.unitLabel}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, unitLabel: e.target.value }))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <FloatingInput
                      id="p-price"
                      label="Price (₹)"
                      type="number"
                      inputMode="numeric"
                      value={form.price}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, price: e.target.value }))
                      }
                    />
                    <FloatingInput
                      id="p-mrp"
                      label="MRP (₹)"
                      type="number"
                      inputMode="numeric"
                      value={form.mrp}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, mrp: e.target.value }))
                      }
                    />
                    <FloatingInput
                      id="p-stock"
                      label="Stock qty"
                      type="number"
                      inputMode="numeric"
                      value={form.stock}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, stock: e.target.value }))
                      }
                    />
                  </div>

                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, description: e.target.value }))
                    }
                    placeholder="Product description"
                    className="w-full rounded-2xl border border-line p-3.5 text-sm focus:outline-none focus:border-primary-btn"
                  />

                  <div className="flex justify-end gap-2 pt-2">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setModalOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit">Save product</Button>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <label
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleImageFile(e.dataTransfer.files?.[0]);
                    }}
                    className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#8ED9AD] bg-primary-soft/50 p-4 text-center cursor-pointer hover:bg-primary-soft"
                  >
                    <UploadCloud className="w-6 h-6 text-primary-btn" />
                    <span className="text-xs font-semibold text-primary-dark">
                      Drop product image or click to upload
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageFile(e.target.files?.[0])}
                    />
                  </label>

                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                    {PRESET_IMAGES.map((img) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, image: img }))}
                        className={`w-11 h-11 rounded-xl border p-1 shrink-0 cursor-pointer ${
                          form.image === img
                            ? "border-primary-btn bg-primary-soft"
                            : "border-line"
                        }`}
                      >
                        <Image
                          src={img}
                          alt=""
                          width={34}
                          height={34}
                          className="object-contain"
                        />
                      </button>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-bg border border-line p-4">
                    <p className="text-xs font-bold uppercase text-muted mb-2">
                      Live Storefront Card Preview
                    </p>
                    <div className="max-w-[220px] mx-auto pointer-events-none">
                      <ProductCard product={previewProduct} />
                    </div>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirm Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <div
            className="fixed inset-0 z-[80] bg-ink/25 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Confirm delete product"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="w-full max-w-sm bg-card rounded-[24px] p-6 border border-line shadow-2xl text-center space-y-4"
            >
              <h3 className="font-heading text-lg font-bold text-ink">
                Delete &ldquo;{deleteTarget.name}&rdquo;?
              </h3>
              <p className="text-xs text-muted">
                This removes the item from your storefront catalog immediately.
              </p>
              <div className="flex justify-center gap-2">
                <Button variant="ghost" onClick={() => setDeleteTarget(null)}>
                  Cancel
                </Button>
                <Button
                  variant="dangerSolid"
                  onClick={() => {
                    deleteProduct(deleteTarget.id);
                    setDeleteTarget(null);
                  }}
                >
                  Delete product
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
