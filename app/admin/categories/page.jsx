"use client";

import { useState } from "react";
import { AnimatePresence, motion, Reorder } from "framer-motion";
import { GripVertical, Pencil, Plus, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import CategoryIcon from "@/components/ui/CategoryIcon";
import Button from "@/components/ui/Button";
import FloatingInput from "@/components/ui/FloatingInput";

const ICONS = [
  "Carrot",
  "Apple",
  "Milk",
  "Croissant",
  "Wheat",
  "Cookie",
  "Coffee",
  "Sparkles",
];

const PALETTE = [
  { tint: "#E8F7EE", accent: "#22A559" },
  { tint: "#FFF1E6", accent: "#FF8A3D" },
  { tint: "#EEF6FF", accent: "#3B82F6" },
  { tint: "#FFF8E1", accent: "#E5A100" },
  { tint: "#F3EEFF", accent: "#7C4DFF" },
];

export default function AdminCategoriesPage() {
  const { categories, setCategories, products, upsertCategory } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(null);

  const openAdd = () => {
    setForm({
      id: `cat-${Date.now()}`,
      slug: "",
      name: "",
      icon: "Carrot",
      tint: "#E8F7EE",
      accent: "#22A559",
      description: "",
    });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setForm({ ...cat });
    setModalOpen(true);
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
    upsertCategory({ ...form, slug });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#1F2D26]">
            Categories ({categories.length})
          </h1>
          <p className="text-xs text-[#5B6B63]">
            Drag categories to reorder how they appear on the home page
          </p>
        </div>
        <Button onClick={openAdd}>
          <Plus className="w-4 h-4" />
          <span>Add category</span>
        </Button>
      </div>

      <Reorder.Group
        axis="y"
        values={categories}
        onReorder={setCategories}
        className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
      >
        {categories.map((cat) => {
          const count = products.filter(
            (p) => p.categorySlug === cat.slug
          ).length;
          return (
            <Reorder.Item
              key={cat.id}
              value={cat}
              whileDrag={{
                scale: 1.02,
                boxShadow: "0 14px 32px rgba(34,165,89,0.18)",
              }}
              className="bg-white rounded-[22px] border border-[#E5EDE8] p-4 shadow-card flex items-center justify-between gap-3 cursor-grab active:cursor-grabbing"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <GripVertical className="w-4 h-4 text-[#9AA9A1] shrink-0" />
                <span
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: cat.tint, color: cat.accent }}
                >
                  <CategoryIcon name={cat.icon} className="w-6 h-6" />
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-sm font-bold text-[#1F2D26] truncate">
                    {cat.name}
                  </p>
                  <p className="text-xs text-[#5B6B63]">
                    {count} products · /{cat.slug}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label={`Edit ${cat.name}`}
                onClick={() => openEdit(cat)}
                className="p-2 rounded-full hover:bg-[#E8F7EE] text-[#1B8A4A] cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
              </button>
            </Reorder.Item>
          );
        })}
      </Reorder.Group>

      <AnimatePresence>
        {modalOpen && form && (
          <div className="fixed inset-0 z-[80] bg-[#1F2D26]/25 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="w-full max-w-md bg-white rounded-[24px] border border-[#E5EDE8] p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-lg font-bold text-[#1F2D26]">
                  {categories.some((c) => c.id === form.id)
                    ? "Edit Category"
                    : "New Category"}
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-full hover:bg-[#F3F7F4] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleSave} className="space-y-4">
                <FloatingInput
                  id="cat-name"
                  label="Category name"
                  value={form.name}
                  required
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                />
                <FloatingInput
                  id="cat-desc"
                  label="Short description"
                  value={form.description}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, description: e.target.value }))
                  }
                />
                <div>
                  <p className="text-xs font-semibold text-[#5B6B63] mb-2">
                    Icon
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ICONS.map((ic) => (
                      <button
                        key={ic}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, icon: ic }))}
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center cursor-pointer ${
                          form.icon === ic
                            ? "border-[#22A559] bg-[#E8F7EE] text-[#22A559]"
                            : "border-[#E5EDE8] text-[#5B6B63]"
                        }`}
                      >
                        <CategoryIcon name={ic} className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#5B6B63] mb-2">
                    Tint Color
                  </p>
                  <div className="flex gap-2.5">
                    {PALETTE.map((p) => (
                      <button
                        key={p.tint}
                        type="button"
                        onClick={() =>
                          setForm((f) => ({
                            ...f,
                            tint: p.tint,
                            accent: p.accent,
                          }))
                        }
                        style={{ backgroundColor: p.tint }}
                        className={`w-9 h-9 rounded-full border-2 cursor-pointer ${
                          form.tint === p.tint
                            ? "border-[#1F2D26] scale-110"
                            : "border-[#E5EDE8]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <Button type="submit" className="w-full">
                  Save category
                </Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
