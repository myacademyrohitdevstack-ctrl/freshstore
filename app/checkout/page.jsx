"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Banknote,
  Calendar,
  Check,
  ChevronLeft,
  Clock,
  CreditCard,
  MapPin,
  Plus,
  Smartphone,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import Button from "@/components/ui/Button";
import FloatingInput from "@/components/ui/FloatingInput";
import {
  EASE_SMOOTH,
  sheetBottom,
  slideHorizontal,
} from "@/lib/animations";

const STEPS = [
  { key: "address", label: "Address" },
  { key: "slot", label: "Slot" },
  { key: "payment", label: "Payment" },
  { key: "review", label: "Review" },
];

const SLOTS_BY_DAY = {
  Today: [
    "Express (25–30 mins)",
    "3:00 PM – 4:00 PM",
    "5:00 PM – 6:00 PM",
    "7:00 PM – 8:00 PM",
  ],
  Tomorrow: [
    "7:00 AM – 8:00 AM",
    "9:00 AM – 10:00 AM",
    "12:00 PM – 1:00 PM",
    "6:00 PM – 7:00 PM",
  ],
};

export default function CheckoutPage() {
  const router = useRouter();
  const {
    addresses,
    addAddress,
    detailedCart,
    cartSummary,
    placeOrder,
    showToast,
  } = useStore();

  const [stepIdx, setStepIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses.find((a) => a.isDefault)?.id || addresses[0]?.id || ""
  );
  const [day, setDay] = useState("Today");
  const [timeSlot, setTimeSlot] = useState("Express (25–30 mins)");
  const [paymentMethod, setPaymentMethod] = useState("UPI on Delivery");

  // Add new address sheet
  const [addrModalOpen, setAddrModalOpen] = useState(false);
  const [newAddr, setNewAddr] = useState({
    tag: "Home",
    name: "",
    phone: "",
    line1: "",
    landmark: "",
    city: "Mohali",
    pincode: "160055",
  });
  const [addrErrors, setAddrErrors] = useState({});

  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  const goStep = (next) => {
    setDirection(next > stepIdx ? 1 : -1);
    setStepIdx(next);
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    const errs = {};
    if (!newAddr.name.trim()) errs.name = "Please enter recipient name";
    if (!/^\+?[\d\s]{10,14}$/.test(newAddr.phone.trim()))
      errs.phone = "Enter a valid 10-digit mobile number";
    if (!newAddr.line1.trim()) errs.line1 = "Enter flat, house no. or street";
    if (!/^\d{6}$/.test(newAddr.pincode.trim()))
      errs.pincode = "Enter a valid 6-digit pincode";

    if (Object.keys(errs).length > 0) {
      setAddrErrors(errs);
      return;
    }

    const created = addAddress({ ...newAddr, isDefault: true });
    setSelectedAddressId(created.id);
    setAddrModalOpen(false);
    setAddrErrors({});
    setNewAddr({
      tag: "Home",
      name: "",
      phone: "",
      line1: "",
      landmark: "",
      city: "Mohali",
      pincode: "160055",
    });
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      showToast({ message: "Please select a delivery address", type: "error" });
      goStep(0);
      return;
    }
    const order = placeOrder({
      address: selectedAddress,
      slot: `${day} · ${timeSlot}`,
      paymentMethod,
    });
    router.push(`/order-success/${order.id}`);
  };

  if (detailedCart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <Image
          src="/images/illustrations/empty-cart.svg"
          alt="Empty cart"
          width={180}
          height={160}
          className="mx-auto"
        />
        <h1 className="font-heading text-2xl font-bold text-[#1F2D26]">
          Your basket is empty
        </h1>
        <p className="text-sm text-[#5B6B63]">
          Add fresh groceries first before heading to checkout.
        </p>
        <Link href="/products">
          <Button>Explore fresh picks</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 py-6 pb-28 md:pb-12 space-y-6">
      {/* Animated Step Indicator (equal-width grid columns so connector segments match evenly) */}
      <div className="bg-card rounded-[24px] border border-line p-4 sm:p-5 shadow-card">
        <div className="grid grid-cols-4 max-w-2xl mx-auto">
          {STEPS.map((st, idx) => {
            const done = idx < stepIdx;
            const current = idx === stepIdx;
            return (
              <div
                key={st.key}
                className="relative flex flex-col items-center text-center"
              >
                {idx < STEPS.length - 1 && (
                  <div className="absolute top-4 left-1/2 w-full h-1 bg-line z-0">
                    <motion.div
                      initial={false}
                      animate={{ width: idx < stepIdx ? "100%" : "0%" }}
                      transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                      className="h-full bg-primary-btn"
                    />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => idx <= stepIdx && goStep(idx)}
                  className="relative z-10 flex flex-col sm:flex-row items-center gap-1 sm:gap-2 cursor-pointer"
                >
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                      done
                        ? "bg-primary-btn text-white"
                        : current
                        ? "bg-primary-btn text-white ring-4 ring-primary-soft"
                        : "bg-[#F1F5F2] text-muted"
                    }`}
                  >
                    {done ? <Check className="w-4 h-4" /> : idx + 1}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      done || current ? "text-ink" : "text-muted"
                    }`}
                  >
                    {st.label}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Sliding Step Card */}
        <div className="lg:col-span-8 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            {stepIdx === 0 && (
              <motion.section
                key="step-address"
                custom={direction}
                variants={slideHorizontal}
                initial="enter"
                animate="center"
                exit="exit"
                className="bg-white rounded-[24px] border border-[#E5EDE8] p-5 sm:p-7 shadow-card space-y-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-heading text-xl font-bold text-ink">
                      Select delivery address
                    </h2>
                    <p className="text-xs text-muted">
                      Where should our rider drop your fresh basket?
                    </p>
                  </div>
                  <Button
                    variant="soft"
                    size="sm"
                    onClick={() => setAddrModalOpen(true)}
                    className="whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add new</span>
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {addresses.map((addr) => {
                    const selected = addr.id === selectedAddressId;
                    return (
                      <button
                        key={addr.id}
                        type="button"
                        onClick={() => setSelectedAddressId(addr.id)}
                        className={`text-left rounded-[20px] p-4 border-2 transition-all cursor-pointer ${
                          selected
                            ? "border-[#22A559] bg-[#E8F7EE]/45"
                            : "border-[#E5EDE8] bg-white hover:border-[#C8DDD0]"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="rounded-full bg-white border border-line px-2.5 py-0.5 text-xs font-bold text-primary-dark">
                            {addr.tag}
                          </span>
                          <span
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              selected
                                ? "border-[#22A559] bg-[#22A559] text-white"
                                : "border-[#CBD8D0]"
                            }`}
                          >
                            {selected && <Check className="w-3 h-3" />}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-[#1F2D26]">
                          {addr.name}
                        </p>
                        <p className="text-xs text-[#5B6B63] mt-1 leading-relaxed">
                          {addr.line1}, {addr.city} – {addr.pincode}
                        </p>
                        <p className="text-xs text-[#5B6B63] mt-1">{addr.phone}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="hidden md:flex justify-end pt-2">
                  <Button size="lg" onClick={() => goStep(1)}>
                    Continue to delivery slot
                  </Button>
                </div>
              </motion.section>
            )}

            {stepIdx === 1 && (
              <motion.section
                key="step-slot"
                custom={direction}
                variants={slideHorizontal}
                initial="enter"
                animate="center"
                exit="exit"
                className="bg-white rounded-[24px] border border-[#E5EDE8] p-5 sm:p-7 shadow-card space-y-5"
              >
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#1F2D26]">
                    Choose delivery slot
                  </h2>
                  <p className="text-xs text-[#5B6B63]">
                    Pick instant 30-min dispatch or schedule a calm morning window
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  {["Today", "Tomorrow"].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setDay(d);
                        setTimeSlot(SLOTS_BY_DAY[d][0]);
                      }}
                      className={`h-10 px-5 rounded-full text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                        day === d
                          ? "bg-[#22A559] text-white"
                          : "bg-[#F3F7F4] text-[#5B6B63]"
                      }`}
                    >
                      <Calendar className="w-4 h-4" />
                      <span>{d}</span>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SLOTS_BY_DAY[day].map((slot) => {
                    const active = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`rounded-2xl p-4 border text-left flex items-center justify-between transition-all cursor-pointer ${
                          active
                            ? "bg-[#22A559] text-white border-[#22A559] shadow-card"
                            : "bg-[#FAFAF5] text-[#1F2D26] border-[#E5EDE8] hover:border-[#22A559]/50"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm font-semibold">{slot}</span>
                        </div>
                        {active && <Check className="w-4 h-4" />}
                      </button>
                    );
                  })}
                </div>

                <div className="hidden md:flex items-center justify-between pt-2">
                  <Button variant="ghost" onClick={() => goStep(0)}>
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </Button>
                  <Button size="lg" onClick={() => goStep(2)}>
                    Continue to payment
                  </Button>
                </div>
              </motion.section>
            )}

            {stepIdx === 2 && (
              <motion.section
                key="step-payment"
                custom={direction}
                variants={slideHorizontal}
                initial="enter"
                animate="center"
                exit="exit"
                className="bg-white rounded-[24px] border border-[#E5EDE8] p-5 sm:p-7 shadow-card space-y-5"
              >
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#1F2D26]">
                    Payment method
                  </h2>
                  <p className="text-xs text-[#5B6B63]">
                    Pay conveniently when your groceries arrive fresh
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      id: "UPI on Delivery",
                      icon: Smartphone,
                      title: "UPI on Delivery",
                      desc: "Scan rider QR via GPay, PhonePe, or Paytm at doorstep",
                      disabled: false,
                    },
                    {
                      id: "Cash on Delivery",
                      icon: Banknote,
                      title: "Cash on Delivery",
                      desc: "Pay cash after checking your fresh produce",
                      disabled: false,
                    },
                    {
                      id: "Razorpay Online",
                      icon: CreditCard,
                      title: "Cards / Netbanking (Razorpay)",
                      desc: "Coming soon · Launching next week",
                      disabled: true,
                    },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    const active = paymentMethod === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={opt.disabled}
                        onClick={() => setPaymentMethod(opt.id)}
                        className={`w-full text-left rounded-[20px] p-4 border-2 flex items-center justify-between gap-4 transition-all ${
                          opt.disabled
                            ? "opacity-55 bg-[#F8FAF9] border-[#E5EDE8] cursor-not-allowed"
                            : active
                            ? "border-[#22A559] bg-[#E8F7EE]/50 cursor-pointer"
                            : "border-[#E5EDE8] bg-white hover:border-[#C8DDD0] cursor-pointer"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="w-11 h-11 rounded-2xl bg-[#E8F7EE] text-[#22A559] flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" />
                          </span>
                          <div>
                            <p className="text-sm font-bold text-[#1F2D26]">
                              {opt.title}
                            </p>
                            <p className="text-xs text-[#5B6B63] mt-0.5">
                              {opt.desc}
                            </p>
                          </div>
                        </div>
                        {!opt.disabled && (
                          <span
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                              active
                                ? "border-[#22A559] bg-[#22A559] text-white"
                                : "border-[#CBD8D0]"
                            }`}
                          >
                            {active && <Check className="w-3 h-3" />}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="hidden md:flex items-center justify-between pt-2">
                  <Button variant="ghost" onClick={() => goStep(1)}>
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </Button>
                  <Button size="lg" onClick={() => goStep(3)}>
                    Review order
                  </Button>
                </div>
              </motion.section>
            )}

            {stepIdx === 3 && (
              <motion.section
                key="step-review"
                custom={direction}
                variants={slideHorizontal}
                initial="enter"
                animate="center"
                exit="exit"
                className="bg-white rounded-[24px] border border-[#E5EDE8] p-5 sm:p-7 shadow-card space-y-5"
              >
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#1F2D26]">
                    Review your order
                  </h2>
                  <p className="text-xs text-[#5B6B63]">
                    Quick final look before we start packing your basket
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-[#FAFAF5] border border-[#E5EDE8] p-4 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#5B6B63] flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#22A559]" /> Address
                      </span>
                      <button
                        type="button"
                        onClick={() => goStep(0)}
                        className="text-xs font-semibold text-[#22A559] cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                    <p className="text-xs font-bold text-[#1F2D26]">
                      {selectedAddress?.name} ({selectedAddress?.tag})
                    </p>
                    <p className="text-xs text-[#5B6B63]">
                      {selectedAddress?.line1}, {selectedAddress?.pincode}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FAFAF5] border border-[#E5EDE8] p-4 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#5B6B63] flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#22A559]" /> Slot
                      </span>
                      <button
                        type="button"
                        onClick={() => goStep(1)}
                        className="text-xs font-semibold text-[#22A559] cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                    <p className="text-xs font-bold text-[#1F2D26]">{day}</p>
                    <p className="text-xs text-[#5B6B63]">{timeSlot}</p>
                  </div>

                  <div className="rounded-2xl bg-[#FAFAF5] border border-[#E5EDE8] p-4 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#5B6B63] flex items-center gap-1">
                        <Smartphone className="w-3.5 h-3.5 text-[#22A559]" /> Payment
                      </span>
                      <button
                        type="button"
                        onClick={() => goStep(2)}
                        className="text-xs font-semibold text-[#22A559] cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                    <p className="text-xs font-bold text-[#1F2D26]">
                      {paymentMethod}
                    </p>
                    <p className="text-xs text-[#5B6B63]">Pay at doorstep</p>
                  </div>
                </div>

                <div className="divide-y divide-[#E5EDE8] border border-[#E5EDE8] rounded-2xl">
                  {detailedCart.map((item) => (
                    <div
                      key={`${item.productId}-${item.unitIndex}`}
                      className="flex items-center justify-between gap-3 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          width={40}
                          height={40}
                          className="rounded-xl bg-[#F5FAF7] p-1 object-contain"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#1F2D26]">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-[#5B6B63]">
                            {item.unit.label} × {item.qty}
                          </p>
                        </div>
                      </div>
                      <span className="font-heading text-sm font-bold text-[#1F2D26]">
                        ₹{item.lineTotal}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="hidden md:flex items-center justify-between pt-2">
                  <Button variant="ghost" onClick={() => goStep(2)}>
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </Button>
                  <Button
                    variant="accent"
                    size="lg"
                    shine
                    onClick={handlePlaceOrder}
                  >
                    Place order · ₹{cartSummary.total}
                  </Button>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop Sticky Order Summary */}
        <aside className="lg:col-span-4 bg-white rounded-[24px] border border-[#E5EDE8] p-6 shadow-card space-y-4 lg:sticky lg:top-24">
          <h3 className="font-heading text-lg font-bold text-[#1F2D26]">
            Order Summary ({cartSummary.itemCount})
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-[#5B6B63]">
              <span>Items total</span>
              <span className="font-medium text-[#1F2D26]">
                ₹{cartSummary.itemTotal}
              </span>
            </div>
            <div className="flex justify-between text-[#5B6B63]">
              <span>Delivery fee</span>
              <span className="font-semibold text-[#22A559]">
                {cartSummary.deliveryFee === 0
                  ? "FREE"
                  : `₹${cartSummary.deliveryFee}`}
              </span>
            </div>
            {cartSummary.couponDiscount > 0 && (
              <div className="flex justify-between text-[#22A559] font-medium">
                <span>Coupon discount</span>
                <span>−₹{cartSummary.couponDiscount}</span>
              </div>
            )}
            <div className="pt-3 border-t border-[#E5EDE8] flex justify-between font-heading text-lg font-bold text-[#1F2D26]">
              <span>Total payable</span>
              <span>₹{cartSummary.total}</span>
            </div>
          </div>
          {cartSummary.savingsOnMrp + cartSummary.couponDiscount > 0 && (
            <div className="rounded-2xl bg-[#E8F7EE] px-3.5 py-2.5 text-xs font-semibold text-[#1B8A4A]">
              You save ₹{cartSummary.savingsOnMrp + cartSummary.couponDiscount} on this order!
            </div>
          )}
        </aside>
      </div>

      {/* Mobile sticky bottom action bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-line px-4 py-3 pb-safe flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-muted">Total payable</p>
          <p className="font-heading text-xl font-bold text-ink">
            ₹{cartSummary.total}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {stepIdx > 0 && (
            <Button variant="ghost" onClick={() => goStep(stepIdx - 1)}>
              Back
            </Button>
          )}
          {stepIdx < 3 ? (
            <Button onClick={() => goStep(stepIdx + 1)}>Next step</Button>
          ) : (
            <Button variant="accent" shine onClick={handlePlaceOrder}>
              Place order
            </Button>
          )}
        </div>
      </div>

      {/* Add New Address Sheet / Modal */}
      <AnimatePresence>
        {addrModalOpen && (
          <div className="fixed inset-0 z-[80]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAddrModalOpen(false)}
              className="absolute inset-0 bg-[#1F2D26]/25 backdrop-blur-xs"
            />
            <motion.div
              variants={sheetBottom}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute left-0 right-0 bottom-0 md:left-1/2 md:top-1/2 md:bottom-auto md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg bg-white rounded-t-[28px] md:rounded-[28px] p-6 shadow-2xl border border-[#E5EDE8]"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading text-lg font-bold text-[#1F2D26]">
                  Add new address
                </h3>
                <button
                  type="button"
                  onClick={() => setAddrModalOpen(false)}
                  className="p-2 rounded-full hover:bg-[#F3F7F4] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleSaveAddress} className="space-y-3.5">
                <div className="flex gap-2">
                  {["Home", "Work", "Other"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNewAddr((a) => ({ ...a, tag: t }))}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                        newAddr.tag === t
                          ? "bg-[#22A559] text-white"
                          : "bg-[#F3F7F4] text-[#5B6B63]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <FloatingInput
                  id="addr-name"
                  label="Recipient full name"
                  value={newAddr.name}
                  error={addrErrors.name}
                  onChange={(e) =>
                    setNewAddr((a) => ({ ...a, name: e.target.value }))
                  }
                />
                <FloatingInput
                  id="addr-phone"
                  label="Mobile number"
                  value={newAddr.phone}
                  error={addrErrors.phone}
                  onChange={(e) =>
                    setNewAddr((a) => ({ ...a, phone: e.target.value }))
                  }
                />
                <FloatingInput
                  id="addr-line1"
                  label="Flat / House No. / Street"
                  value={newAddr.line1}
                  error={addrErrors.line1}
                  onChange={(e) =>
                    setNewAddr((a) => ({ ...a, line1: e.target.value }))
                  }
                />
                <div className="grid grid-cols-2 gap-3">
                  <FloatingInput
                    id="addr-city"
                    label="City"
                    value={newAddr.city}
                    onChange={(e) =>
                      setNewAddr((a) => ({ ...a, city: e.target.value }))
                    }
                  />
                  <FloatingInput
                    id="addr-pin"
                    label="Pincode"
                    maxLength={6}
                    value={newAddr.pincode}
                    error={addrErrors.pincode}
                    onChange={(e) =>
                      setNewAddr((a) => ({
                        ...a,
                        pincode: e.target.value.replace(/\D/g, ""),
                      }))
                    }
                  />
                </div>
                <Button type="submit" size="lg" className="w-full">
                  Save & use address
                </Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
