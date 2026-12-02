"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronRight,
  Heart,
  HelpCircle,
  Info,
  LogOut,
  MapPin,
  Package,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/product/ProductCard";
import Button from "@/components/ui/Button";
import FloatingInput from "@/components/ui/FloatingInput";
import { EASE_SMOOTH, SPRING_TAP } from "@/lib/animations";

const MENU_TABS = [
  { key: "profile", label: "My Profile", icon: User },
  { key: "addresses", label: "Saved Addresses", icon: MapPin },
  { key: "wishlist", label: "Wishlist", icon: Heart },
];

export default function AccountPage() {
  const router = useRouter();
  const {
    user,
    login,
    logout,
    updateUserProfile,
    addresses,
    addAddress,
    updateAddress,
    deleteAddress,
    wishlist,
    products,
  } = useStore();

  const [activeTab, setActiveTab] = useState("profile");
  const [name, setName] = useState(user?.name || "Aarav Sharma");
  const [email, setEmail] = useState(user?.email || "aarav@freshcart.local");
  const [phone, setPhone] = useState(user?.phone || "+91 98765 43210");
  const [savedTick, setSavedTick] = useState(false);

  // Address modal + delete confirm
  const [addrModal, setAddrModal] = useState(false);
  const [editingAddrId, setEditingAddrId] = useState(null);
  const [addrForm, setAddrForm] = useState({
    tag: "Home",
    name: "",
    phone: "",
    line1: "",
    city: "Mohali",
    pincode: "160055",
  });
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#E8F7EE] text-[#22A559] mx-auto flex items-center justify-center">
          <User className="w-8 h-8" />
        </div>
        <h1 className="font-heading text-2xl font-bold text-[#1F2D26]">
          Sign in to view your account
        </h1>
        <p className="text-sm text-[#5B6B63]">
          Manage your saved Mohali & Chandigarh addresses, wishlist, and quick reorders.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link href="/login">
            <Button size="lg" className="w-full sm:w-auto">
              Go to Login
            </Button>
          </Link>
          <Button
            variant="soft"
            size="lg"
            onClick={() => login({ role: "customer" })}
          >
            Demo Customer Login
          </Button>
        </div>
      </div>
    );
  }

  const initials = user.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateUserProfile({ name, email, phone });
    setSavedTick(true);
    setTimeout(() => setSavedTick(false), 1600);
  };

  const openAddAddress = () => {
    setEditingAddrId(null);
    setAddrForm({
      tag: "Home",
      name: user.name,
      phone: user.phone,
      line1: "",
      city: "Mohali",
      pincode: "160055",
    });
    setAddrModal(true);
  };

  const openEditAddress = (addr) => {
    setEditingAddrId(addr.id);
    setAddrForm({
      tag: addr.tag,
      name: addr.name,
      phone: addr.phone,
      line1: addr.line1,
      city: addr.city,
      pincode: addr.pincode,
    });
    setAddrModal(true);
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!addrForm.line1.trim()) return;
    if (editingAddrId) {
      updateAddress(editingAddrId, addrForm);
    } else {
      addAddress(addrForm);
    }
    setAddrModal(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8 pb-24 space-y-6">
      {/* Profile header card */}
      <div className="bg-white rounded-[28px] border border-[#E5EDE8] p-5 sm:p-7 shadow-card flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="w-15 h-15 rounded-full bg-[#E8F7EE] text-[#1B8A4A] font-heading text-xl font-bold flex items-center justify-center">
            {initials}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#1F2D26]">
                {user.name}
              </h1>
              {user.role === "admin" && (
                <span className="rounded-full bg-[#FFF1E6] text-[#D96014] text-xs font-bold px-2.5 py-0.5">
                  Admin
                </span>
              )}
            </div>
            <p className="text-sm text-[#5B6B63]">
              {user.phone} · {user.email}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {user.role === "admin" && (
            <Link href="/admin">
              <Button variant="soft" size="sm">
                <ShieldCheck className="w-4 h-4" />
                <span>Open Admin</span>
              </Button>
            </Link>
          )}
          <Button
            variant="danger"
            size="sm"
            onClick={() => {
              logout();
              router.push("/");
            }}
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </Button>
        </div>
      </div>

      {/* Mobile Tappable Quick Rows */}
      <div className="md:hidden bg-white rounded-[24px] border border-[#E5EDE8] divide-y divide-[#E5EDE8] overflow-hidden shadow-card">
        {MENU_TABS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveTab(item.key)}
              className={`w-full px-5 py-4 flex items-center justify-between text-left active:bg-[#E8F7EE] transition-colors ${
                active ? "bg-[#E8F7EE]/60" : ""
              }`}
            >
              <span className="flex items-center gap-3 text-sm font-semibold text-[#1F2D26]">
                <Icon className="w-4 h-4 text-[#22A559]" />
                {item.label}
              </span>
              <ChevronRight className="w-4 h-4 text-[#5B6B63]" />
            </button>
          );
        })}
        <Link
          href="/orders"
          className="w-full px-5 py-4 flex items-center justify-between active:bg-[#E8F7EE]"
        >
          <span className="flex items-center gap-3 text-sm font-semibold text-[#1F2D26]">
            <Package className="w-4 h-4 text-[#22A559]" />
            My Orders
          </span>
          <ChevronRight className="w-4 h-4 text-[#5B6B63]" />
        </Link>
        <Link
          href="/contact"
          className="w-full px-5 py-4 flex items-center justify-between active:bg-[#E8F7EE]"
        >
          <span className="flex items-center gap-3 text-sm font-semibold text-[#1F2D26]">
            <HelpCircle className="w-4 h-4 text-[#22A559]" />
            Help & Support
          </span>
          <ChevronRight className="w-4 h-4 text-[#5B6B63]" />
        </Link>
        <Link
          href="/about"
          className="w-full px-5 py-4 flex items-center justify-between active:bg-[#E8F7EE]"
        >
          <span className="flex items-center gap-3 text-sm font-semibold text-[#1F2D26]">
            <Info className="w-4 h-4 text-[#22A559]" />
            About FreshCart
          </span>
          <ChevronRight className="w-4 h-4 text-[#5B6B63]" />
        </Link>
      </div>

      {/* Desktop Sidebar + Content Panel */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <aside className="hidden md:block md:col-span-4 lg:col-span-3 bg-white rounded-[24px] border border-[#E5EDE8] p-3 shadow-card space-y-1">
          {MENU_TABS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveTab(item.key)}
                className={`relative w-full px-4 py-3 rounded-2xl flex items-center gap-3 text-sm font-semibold cursor-pointer transition-colors ${
                  active ? "text-[#1B8A4A]" : "text-[#5B6B63] hover:text-[#1F2D26]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="account-sidebar-pill"
                    transition={SPRING_TAP}
                    className="absolute inset-0 rounded-2xl bg-[#E8F7EE]"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
          <Link
            href="/orders"
            className="w-full px-4 py-3 rounded-2xl flex items-center gap-3 text-sm font-semibold text-muted hover:text-ink hover:bg-bg"
          >
            <Package className="w-4 h-4" />
            <span>My Orders</span>
          </Link>
          <Link
            href="/contact"
            className="w-full px-4 py-3 rounded-2xl flex items-center gap-3 text-sm font-semibold text-muted hover:text-ink hover:bg-bg"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Help & Support</span>
          </Link>
          <Link
            href="/about"
            className="w-full px-4 py-3 rounded-2xl flex items-center gap-3 text-sm font-semibold text-muted hover:text-ink hover:bg-bg"
          >
            <Info className="w-4 h-4" />
            <span>About FreshCart</span>
          </Link>
        </aside>

        <div className="md:col-span-8 lg:col-span-9">
          <AnimatePresence mode="wait">
            {activeTab === "profile" && (
              <motion.section
                key="tab-profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                className="bg-white rounded-[24px] border border-[#E5EDE8] p-6 shadow-card space-y-5"
              >
                <h2 className="font-heading text-xl font-bold text-[#1F2D26]">
                  Profile Details
                </h2>
                <form onSubmit={handleProfileSave} className="space-y-4 max-w-lg">
                  <FloatingInput
                    id="prof-name"
                    label="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <FloatingInput
                    id="prof-email"
                    label="Email address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <FloatingInput
                    id="prof-phone"
                    label="Phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <Button type="submit" size="lg">
                    {savedTick ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Saved!</span>
                      </>
                    ) : (
                      <span>Save changes</span>
                    )}
                  </Button>
                </form>
              </motion.section>
            )}

            {activeTab === "addresses" && (
              <motion.section
                key="tab-addresses"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                className="bg-white rounded-[24px] border border-[#E5EDE8] p-6 shadow-card space-y-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-xl font-bold text-[#1F2D26]">
                    Saved Addresses
                  </h2>
                  <Button size="sm" onClick={openAddAddress}>
                    <Plus className="w-4 h-4" />
                    <span>Add address</span>
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className={`rounded-[20px] p-4 border space-y-2 ${
                        addr.isDefault
                          ? "border-[#22A559] bg-[#E8F7EE]/40"
                          : "border-[#E5EDE8]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-white border border-[#E5EDE8] px-2.5 py-0.5 text-xs font-bold text-[#1B8A4A]">
                          {addr.tag}
                        </span>
                        {addr.isDefault && (
                          <span className="text-xs font-bold text-primary-btn">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-bold text-[#1F2D26]">
                        {addr.name}
                      </p>
                      <p className="text-xs text-[#5B6B63]">
                        {addr.line1}, {addr.city} – {addr.pincode}
                      </p>
                      <div className="flex items-center gap-3 pt-2 text-xs font-semibold">
                        {!addr.isDefault && (
                          <button
                            type="button"
                            onClick={() =>
                              updateAddress(addr.id, { isDefault: true })
                            }
                            className="text-[#22A559] hover:underline cursor-pointer"
                          >
                            Set default
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openEditAddress(addr)}
                          className="text-[#5B6B63] hover:text-[#1F2D26] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(addr.id)}
                          className="text-[#E5484D] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {activeTab === "wishlist" && (
              <motion.section
                key="tab-wishlist"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                className="space-y-4"
              >
                <h2 className="font-heading text-xl font-bold text-[#1F2D26]">
                  My Wishlist ({wishlistedProducts.length})
                </h2>
                {wishlistedProducts.length === 0 ? (
                  <div className="bg-white rounded-[24px] border border-[#E5EDE8] p-8 text-center text-sm text-[#5B6B63]">
                    Tap the heart icon on any product to save it here for quick shopping.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                    {wishlistedProducts.map((p, i) => (
                      <ProductCard key={p.id} product={p} index={i} />
                    ))}
                  </div>
                )}
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Add/Edit Address Modal */}
      <AnimatePresence>
        {addrModal && (
          <div className="fixed inset-0 z-[80] bg-[#1F2D26]/25 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="w-full max-w-md bg-white rounded-[24px] p-6 border border-[#E5EDE8] shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-lg font-bold text-[#1F2D26]">
                  {editingAddrId ? "Edit address" : "Add address"}
                </h3>
                <button
                  type="button"
                  onClick={() => setAddrModal(false)}
                  className="p-2 rounded-full hover:bg-[#F3F7F4] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleAddressSubmit} className="space-y-3">
                <div className="flex gap-2">
                  {["Home", "Work", "Other"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setAddrForm((a) => ({ ...a, tag: t }))}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                        addrForm.tag === t
                          ? "bg-[#22A559] text-white"
                          : "bg-[#F3F7F4] text-[#5B6B63]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <FloatingInput
                  id="acc-addr-name"
                  label="Name"
                  value={addrForm.name}
                  onChange={(e) =>
                    setAddrForm((a) => ({ ...a, name: e.target.value }))
                  }
                />
                <FloatingInput
                  id="acc-addr-line1"
                  label="Flat / Street"
                  value={addrForm.line1}
                  onChange={(e) =>
                    setAddrForm((a) => ({ ...a, line1: e.target.value }))
                  }
                />
                <div className="grid grid-cols-2 gap-3">
                  <FloatingInput
                    id="acc-addr-city"
                    label="City"
                    value={addrForm.city}
                    onChange={(e) =>
                      setAddrForm((a) => ({ ...a, city: e.target.value }))
                    }
                  />
                  <FloatingInput
                    id="acc-addr-pin"
                    label="Pincode"
                    maxLength={6}
                    value={addrForm.pincode}
                    onChange={(e) =>
                      setAddrForm((a) => ({ ...a, pincode: e.target.value }))
                    }
                  />
                </div>
                <Button type="submit" className="w-full">
                  Save address
                </Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirm Modal */}
      <AnimatePresence>
        {confirmDeleteId && (
          <div className="fixed inset-0 z-[80] bg-[#1F2D26]/25 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="w-full max-w-sm bg-white rounded-[24px] p-6 border border-[#E5EDE8] shadow-2xl space-y-4 text-center"
            >
              <h3 className="font-heading text-lg font-bold text-[#1F2D26]">
                Delete this address?
              </h3>
              <p className="text-xs text-[#5B6B63]">
                You can always add it again later during checkout.
              </p>
              <div className="flex gap-2 justify-center">
                <Button
                  variant="ghost"
                  onClick={() => setConfirmDeleteId(null)}
                >
                  Cancel
                </Button>
                <Button
                  variant="dangerSolid"
                  onClick={() => {
                    deleteAddress(confirmDeleteId);
                    setConfirmDeleteId(null);
                  }}
                >
                  Delete
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
