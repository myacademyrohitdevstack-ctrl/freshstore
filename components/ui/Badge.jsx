"use client";

const TONES = {
  green: "bg-[#E8F7EE] text-[#1B8A4A]",
  orange: "bg-[#FFF1E6] text-[#D96014]",
  blue: "bg-[#EEF6FF] text-[#2563EB]",
  red: "bg-[#FFF0F0] text-[#E5484D]",
  sun: "bg-[#FFF8DF] text-[#9A6E00]",
  neutral: "bg-[#F1F5F2] text-[#5B6B63]",
  solidOrange: "bg-[#FF8A3D] text-white",
  solidGreen: "bg-[#22A559] text-white",
};

export default function Badge({
  children,
  tone = "green",
  className = "",
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold leading-none ${
        TONES[tone] || TONES.green
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function getOrderStatusTone(status) {
  switch (status) {
    case "Placed":
      return "sun";
    case "Confirmed":
      return "blue";
    case "Packed":
      return "blue";
    case "Out for delivery":
      return "orange";
    case "Delivered":
      return "green";
    case "Cancelled":
      return "red";
    default:
      return "neutral";
  }
}
