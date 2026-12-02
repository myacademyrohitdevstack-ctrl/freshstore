"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { shakeError } from "@/lib/animations";

export default function FloatingInput({
  id,
  label,
  type = "text",
  value = "",
  onChange,
  error,
  required,
  className = "",
  ...props
}) {
  const [focused, setFocused] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const isPassword = type === "password";
  const effectiveType = isPassword ? (showPass ? "text" : "password") : type;
  const isLifted = focused || String(value).length > 0;

  return (
    <motion.div
      animate={error ? shakeError : undefined}
      className={`w-full ${className}`}
    >
      <div
        className={`relative rounded-[16px] bg-card border transition-all ${
          error
            ? "border-danger ring-2 ring-danger/15"
            : focused
            ? "border-primary-btn ring-2 ring-primary/25"
            : "border-line hover:border-[#C8DDD0]"
        }`}
      >
        <input
          id={id}
          type={effectiveType}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          placeholder=" "
          className="peer w-full h-[54px] px-4 pt-5 pb-1.5 text-[15px] text-ink bg-transparent rounded-[16px] focus:outline-none"
          {...props}
        />
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-4 transition-all duration-200 ${
            isLifted
              ? "top-1.5 text-xs font-semibold text-primary-btn"
              : "top-1/2 -translate-y-1/2 text-sm text-muted"
          } ${error ? "!text-danger" : ""}`}
        >
          {label}
        </label>
        {isPassword && (
          <button
            type="button"
            aria-label={showPass ? "Hide password" : "Show password"}
            onClick={() => setShowPass((v) => !v)}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-muted hover:text-ink rounded-full cursor-pointer"
          >
            <motion.span
              key={showPass ? "hide" : "show"}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.16 }}
              className="block"
            >
              {showPass ? (
                <EyeOff className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Eye className="w-4 h-4" strokeWidth={1.75} />
              )}
            </motion.span>
          </button>
        )}
      </div>
      {error && (
        <p className="mt-1.5 px-1 text-xs font-medium text-danger">{error}</p>
      )}
    </motion.div>
  );
}
