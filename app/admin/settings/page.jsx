"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import Button from "@/components/ui/Button";
import FloatingInput from "@/components/ui/FloatingInput";
import { EASE_SMOOTH, SPRING_TAP } from "@/lib/animations";

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useStore();
  const [draft, setDraft] = useState(settings);
  const [newPin, setNewPin] = useState("");
  const [newArea, setNewArea] = useState("");

  const isDirty = JSON.stringify(draft) !== JSON.stringify(settings);

  const addPincode = () => {
    const code = newPin.trim();
    if (!/^\d{6}$/.test(code)) return;
    if (draft.pincodes.some((p) => p.code === code)) return;
    setDraft((d) => ({
      ...d,
      pincodes: [
        ...d.pincodes,
        { code, area: newArea.trim() || "Local Zone" },
      ],
    }));
    setNewPin("");
    setNewArea("");
  };

  const removePincode = (code) => {
    setDraft((d) => ({
      ...d,
      pincodes: d.pincodes.filter((p) => p.code !== code),
    }));
  };

  const handleSave = () => {
    updateSettings(draft);
  };

  return (
    <div className="max-w-4xl space-y-6 pb-20">
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#1F2D26]">
          Store Settings
        </h1>
        <p className="text-xs text-[#5B6B63]">
          Configure neighborhood pincodes, delivery fees, and store timings
        </p>
      </div>

      {/* Store Info */}
      <section className="bg-white rounded-[24px] border border-[#E5EDE8] p-6 shadow-card space-y-4">
        <h2 className="font-heading text-lg font-bold text-[#1F2D26]">
          Store Information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FloatingInput
            id="st-name"
            label="Store name"
            value={draft.storeName}
            onChange={(e) =>
              setDraft((d) => ({ ...d, storeName: e.target.value }))
            }
          />
          <FloatingInput
            id="st-phone"
            label="Support phone"
            value={draft.phone}
            onChange={(e) =>
              setDraft((d) => ({ ...d, phone: e.target.value }))
            }
          />
        </div>
        <FloatingInput
          id="st-addr"
          label="Store address"
          value={draft.address}
          onChange={(e) =>
            setDraft((d) => ({ ...d, address: e.target.value }))
          }
        />
        <div className="grid grid-cols-2 gap-4">
          <FloatingInput
            id="st-open"
            label="Opening time"
            type="time"
            value={draft.openTime}
            onChange={(e) =>
              setDraft((d) => ({ ...d, openTime: e.target.value }))
            }
          />
          <FloatingInput
            id="st-close"
            label="Closing time"
            type="time"
            value={draft.closeTime}
            onChange={(e) =>
              setDraft((d) => ({ ...d, closeTime: e.target.value }))
            }
          />
        </div>
      </section>

      {/* Delivery Pincodes */}
      <section className="bg-white rounded-[24px] border border-[#E5EDE8] p-6 shadow-card space-y-4">
        <h2 className="font-heading text-lg font-bold text-[#1F2D26]">
          Delivery Pincodes
        </h2>
        <div className="flex flex-wrap gap-2">
          <AnimatePresence>
            {draft.pincodes.map((pin) => (
              <motion.span
                key={pin.code}
                layout
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={SPRING_TAP}
                className="inline-flex items-center gap-2 rounded-full bg-[#E8F7EE] border border-[#BEE2CB] pl-3.5 pr-2 py-1.5 text-xs font-semibold text-[#1B8A4A]"
              >
                <span>
                  {pin.code} · {pin.area}
                </span>
                <button
                  type="button"
                  onClick={() => removePincode(pin.code)}
                  aria-label={`Remove ${pin.code}`}
                  className="p-0.5 rounded-full hover:bg-white text-[#1B8A4A] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          <input
            type="text"
            maxLength={6}
            value={newPin}
            onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ""))}
            placeholder="6-digit pincode"
            className="h-10 w-36 px-3.5 rounded-full border border-[#E5EDE8] text-xs focus:outline-none focus:border-[#22A559]"
          />
          <input
            type="text"
            value={newArea}
            onChange={(e) => setNewArea(e.target.value)}
            placeholder="Area name (e.g. Sector 70)"
            className="h-10 flex-1 min-w-[160px] px-3.5 rounded-full border border-[#E5EDE8] text-xs focus:outline-none focus:border-[#22A559]"
          />
          <Button type="button" size="sm" onClick={addPincode}>
            <Plus className="w-4 h-4" />
            <span>Add pincode</span>
          </Button>
        </div>
      </section>

      {/* Fees & Thresholds */}
      <section className="bg-white rounded-[24px] border border-[#E5EDE8] p-6 shadow-card space-y-5">
        <h2 className="font-heading text-lg font-bold text-[#1F2D26]">
          Delivery Fees & Thresholds
        </h2>
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-semibold">
            <span>Standard delivery fee</span>
            <span className="text-[#22A559]">₹{draft.deliveryFee}</span>
          </div>
          <input
            type="range"
            min={0}
            max={60}
            step={5}
            value={draft.deliveryFee}
            onChange={(e) =>
              setDraft((d) => ({ ...d, deliveryFee: Number(e.target.value) }))
            }
            className="w-full accent-[#22A559]"
          />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-semibold">
            <span>Free delivery threshold</span>
            <span className="text-[#22A559]">
              ₹{draft.freeDeliveryThreshold}
            </span>
          </div>
          <input
            type="range"
            min={199}
            max={999}
            step={50}
            value={draft.freeDeliveryThreshold}
            onChange={(e) =>
              setDraft((d) => ({
                ...d,
                freeDeliveryThreshold: Number(e.target.value),
              }))
            }
            className="w-full accent-[#22A559]"
          />
        </div>
      </section>

      {/* Sticky Save Bar on Dirty State */}
      <AnimatePresence>
        {isDirty && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
            className="fixed bottom-20 lg:bottom-6 left-4 right-4 lg:left-[290px] lg:right-8 z-40 bg-white rounded-2xl border border-[#22A559] shadow-2xl px-5 py-3.5 flex items-center justify-between gap-4"
          >
            <p className="text-sm font-semibold text-[#1F2D26]">
              You have unsaved store changes
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDraft(settings)}
              >
                Discard
              </Button>
              <Button size="sm" onClick={handleSave}>
                <Check className="w-4 h-4" />
                <span>Save settings</span>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
