"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { SPRING_TAP } from "@/lib/animations";

const VARIANTS = {
  primary:
    "bg-primary-btn hover:bg-primary-dark text-white shadow-[0_4px_16px_rgba(23,130,68,0.24)]",
  accent:
    "bg-accent-btn hover:bg-accent-dark text-white shadow-[0_6px_18px_rgba(200,80,9,0.26)]",
  outline:
    "border border-primary-btn text-primary-btn bg-white hover:bg-primary-soft",
  soft: "bg-primary-soft text-primary-dark hover:bg-[#D7F0E1]",
  ghost: "text-ink hover:bg-primary-soft/70",
  danger: "bg-[#FFF0F0] text-danger hover:bg-[#FFE0E1]",
  dangerSolid: "bg-danger hover:bg-[#B8282E] text-white",
};

const SIZES = {
  sm: "min-h-[44px] md:min-h-[38px] px-4 text-xs font-semibold",
  md: "min-h-[44px] px-5 text-sm font-semibold",
  lg: "min-h-[48px] px-6 text-base font-semibold",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  shine = false,
  className = "",
  disabled,
  ...props
}) {
  return (
    <motion.button
      whileTap={disabled || loading ? undefined : { scale: 0.96 }}
      transition={SPRING_TAP}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer select-none ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${shine ? "cta-shine" : ""} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </motion.button>
  );
}
