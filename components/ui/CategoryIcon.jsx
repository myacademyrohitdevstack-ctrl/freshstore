"use client";

import {
  Apple,
  Carrot,
  Coffee,
  Cookie,
  Croissant,
  Milk,
  Sparkles,
  Wheat,
  ShoppingBasket,
} from "lucide-react";

const ICON_MAP = {
  Carrot,
  Apple,
  Milk,
  Croissant,
  Wheat,
  Cookie,
  Coffee,
  Sparkles,
};

export default function CategoryIcon({ name, className = "w-5 h-5", style }) {
  const IconComp = ICON_MAP[name] || ShoppingBasket;
  return <IconComp className={className} style={style} strokeWidth={1.75} />;
}
