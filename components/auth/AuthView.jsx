"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Leaf, ShieldCheck, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import Button from "@/components/ui/Button";
import FloatingInput from "@/components/ui/FloatingInput";
import {
  EASE_SMOOTH,
  floatSine,
  slideHorizontal,
  SPRING_TAP,
} from "@/lib/animations";

export default function AuthView({ initialMode = "login" }) {
  const router = useRouter();
  const { login } = useStore();

  const [mode, setMode] = useState(initialMode);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const switchMode = (next) => {
    setMode(next);
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrs = {};
    if (mode === "signup" && !name.trim()) nextErrs.name = "Please enter your name";
    if (!email.includes("@")) nextErrs.email = "Enter a valid email address";
    if (password.length < 4)
      nextErrs.password = "Password must be at least 4 characters";

    if (Object.keys(nextErrs).length > 0) {
      setErrors(nextErrs);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const isAdminEmail = email.toLowerCase().includes("admin");
      login({
        name: name.trim() || (isAdminEmail ? "Store Admin" : "Aarav Sharma"),
        email: email.trim(),
        phone: phone.trim() || "+91 98765 43210",
        role: isAdminEmail ? "admin" : "customer",
      });
      setLoading(false);
      router.push(isAdminEmail ? "/admin" : "/account");
    }, 450);
  };

  const handleDemo = (role) => {
    login({ role });
    router.push(role === "admin" ? "/admin" : "/");
  };

  return (
    <div className="min-h-dvh bg-[#E8F7EE] lg:bg-[#FAFAF5] grid grid-cols-1 lg:grid-cols-12">
      {/* Left Illustrated Mint Panel (desktop) / Top Area (mobile) */}
      <div className="lg:col-span-6 bg-gradient-to-br from-[#E8F7EE] via-[#F2FBF5] to-[#FFFFFF] px-6 py-8 lg:p-12 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="w-10 h-10 rounded-2xl bg-white text-[#22A559] shadow-xs flex items-center justify-center">
              <Leaf className="w-5 h-5" />
            </span>
            <span className="font-heading text-xl font-bold text-[#1F2D26]">
              Fresh<span className="text-[#22A559]">Cart</span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B8A4A] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to store</span>
          </Link>
        </div>

        <div className="my-6 lg:my-auto flex flex-col items-center text-center space-y-4">
          <motion.div variants={floatSine} animate="animate">
            <Image
              src="/images/illustrations/hero-basket.svg"
              alt="Fresh produce basket"
              width={320}
              height={260}
              className="w-44 sm:w-56 lg:w-72 h-auto object-contain"
            />
          </motion.div>
          <div className="max-w-md space-y-2">
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2D26]">
              Morning-fresh groceries at your doorstep
            </h1>
            <p className="text-sm text-[#5B6B63]">
              Sign in for one-tap reorders, saved neighborhood addresses, and live scooter tracking.
            </p>
          </div>
        </div>

        <p className="hidden lg:block text-xs text-[#5B6B63]">
          Serving Mohali & Chandigarh · Open daily 6:30 AM – 11:00 PM
        </p>
      </div>

      {/* Right Form Card / Mobile Rounded Top Sheet */}
      <div className="lg:col-span-6 flex items-center justify-center lg:p-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_SMOOTH }}
          className="w-full lg:max-w-md bg-white rounded-t-[28px] lg:rounded-[28px] border border-[#E5EDE8] p-6 sm:p-8 shadow-card space-y-6"
        >
          {/* Sliding segmented control */}
          <div className="grid grid-cols-2 p-1 rounded-full bg-[#F3F7F4] border border-[#E5EDE8]">
            {[
              { key: "login", label: "Login" },
              { key: "signup", label: "Sign up" },
            ].map((t) => {
              const active = mode === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => switchMode(t.key)}
                  className={`relative h-10 rounded-full text-sm font-semibold cursor-pointer ${
                    active ? "text-white" : "text-[#5B6B63]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="auth-mode-pill"
                      transition={SPRING_TAP}
                      className="absolute inset-0 rounded-full bg-[#22A559]"
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={mode}
              variants={slideHorizontal}
              initial="enter"
              animate="center"
              exit="exit"
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {mode === "signup" && (
                <>
                  <FloatingInput
                    id="auth-name"
                    label="Full name"
                    value={name}
                    error={errors.name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <FloatingInput
                    id="auth-phone"
                    label="Mobile number (optional)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </>
              )}

              <FloatingInput
                id="auth-email"
                label="Email address"
                type="email"
                value={email}
                error={errors.email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <FloatingInput
                id="auth-password"
                label="Password"
                type="password"
                value={password}
                error={errors.password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <Button
                type="submit"
                size="lg"
                loading={loading}
                className="w-full"
              >
                {mode === "login" ? "Sign in to FreshCart" : "Create account"}
              </Button>
            </motion.form>
          </AnimatePresence>

          {/* Demo Mode Box */}
          <div className="rounded-2xl bg-[#E8F7EE]/70 border-2 border-dashed border-[#8ED9AD] p-4 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-primary-dark text-center">
              Demo Mode · One-Click Access
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleDemo("customer")}
                className="w-full"
              >
                <User className="w-3.5 h-3.5" />
                <span>Login as Customer</span>
              </Button>
              <Button
                type="button"
                variant="soft"
                size="sm"
                onClick={() => handleDemo("admin")}
                className="w-full bg-white border border-[#CFEAD9]"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Login as Admin</span>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
