"use client";

import { useEffect } from "react";
import { AlertCircle, RotateCcw } from "lucide-react";
import Button from "@/components/ui/Button";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    if (error) console.error("FreshCart boundary error:", error);
  }, [error]);

  return (
    <div className="min-h-[70dvh] bg-bg flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-card rounded-[24px] border border-line p-8 text-center shadow-card space-y-4">
        <span className="w-14 h-14 rounded-full bg-[#FFF0F0] text-danger mx-auto flex items-center justify-center">
          <AlertCircle className="w-7 h-7" />
        </span>
        <h1 className="font-heading text-xl font-bold text-ink">
          Something tripped in this aisle
        </h1>
        <p className="text-sm text-muted">
          Don&apos;t worry — your basket is safe. Tap below to refresh this view.
        </p>
        <Button onClick={() => reset()} size="lg" className="w-full">
          <RotateCcw className="w-4 h-4" />
          <span>Try again</span>
        </Button>
      </div>
    </div>
  );
}
