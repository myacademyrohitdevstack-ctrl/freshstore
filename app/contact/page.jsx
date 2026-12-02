"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import Button from "@/components/ui/Button";
import FloatingInput from "@/components/ui/FloatingInput";
import { EASE_SMOOTH } from "@/lib/animations";

export default function ContactPage() {
  const { settings } = useStore();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setSent(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 py-10 pb-24 space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-bold text-[#1F2D26]">
          Get in touch
        </h1>
        <p className="text-sm text-[#5B6B63]">
          Questions about an order, bulk kitchen supply, or farm partnerships? Say hello!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-[28px] border border-[#E5EDE8] p-6 sm:p-8 shadow-card">
          {sent ? (
            <div className="py-12 text-center space-y-4">
              <motion.div
                initial={{ x: -30, y: 20, opacity: 0, scale: 0.7 }}
                animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                className="w-16 h-16 rounded-full bg-[#E8F7EE] text-[#22A559] mx-auto flex items-center justify-center"
              >
                <Send className="w-7 h-7" />
              </motion.div>
              <h2 className="font-heading text-xl font-bold text-[#1F2D26]">
                Message flown straight to our store!
              </h2>
              <p className="text-sm text-[#5B6B63]">
                We&apos;ll reply within 15 minutes during store hours.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSent(false);
                  setForm({ name: "", phone: "", message: "" });
                }}
              >
                Send another note
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <FloatingInput
                id="c-name"
                label="Your name"
                value={form.name}
                required
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
              <FloatingInput
                id="c-phone"
                label="Phone or email"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              />
              <div>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  placeholder="How can our neighborhood store help you today?"
                  className="w-full rounded-[16px] border border-[#E5EDE8] p-4 text-sm text-[#1F2D26] focus:outline-none focus:border-[#22A559] focus:ring-2 focus:ring-[#22A559]/25"
                />
              </div>
              <Button type="submit" size="lg">
                <Send className="w-4 h-4" />
                <span>Send message</span>
              </Button>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-[24px] border border-[#E5EDE8] p-6 shadow-card space-y-4">
            <h2 className="font-heading text-lg font-bold text-[#1F2D26]">
              Neighborhood Hub
            </h2>
            <div className="space-y-3 text-sm text-[#5B6B63]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#22A559] shrink-0 mt-1" />
                <span>{settings.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#22A559]" />
                <span>{settings.phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#22A559]" />
                <span>
                  Open daily: {settings.openTime} – {settings.closeTime}
                </span>
              </p>
            </div>
            <a
              href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="block"
            >
              <Button className="w-full">
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </Button>
            </a>
          </div>

          <div className="rounded-[24px] bg-[#E8F7EE] border border-[#CFEAD9] p-6 h-48 flex flex-col items-center justify-center text-center space-y-2">
            <MapPin className="w-8 h-8 text-[#22A559]" />
            <p className="font-heading text-sm font-bold text-[#1F2D26]">
              Mohali Sector 65 Flagship Store
            </p>
            <p className="text-xs text-[#5B6B63]">
              30-min dispatch radius · 6 active pincodes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
