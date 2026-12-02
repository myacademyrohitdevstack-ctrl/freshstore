"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useStore } from "@/context/StoreContext";

export default function FlyToCartLayer() {
  const { flyItems } = useStore();

  return (
    <div className="fixed inset-0 pointer-events-none z-[95]">
      <AnimatePresence>
        {flyItems.map((item) => (
          <motion.div
            key={item.id}
            initial={{
              x: item.startX,
              y: item.startY,
              scale: 1,
              opacity: 1,
            }}
            animate={{
              x: [item.startX, (item.startX + item.targetX) / 2, item.targetX],
              y: [item.startY, Math.min(item.startY, item.targetY) - 70, item.targetY],
              scale: [1, 0.85, 0.3],
              opacity: [1, 0.95, 0.2],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="w-11 h-11 rounded-full bg-white shadow-lg border border-[#E5EDE8] flex items-center justify-center p-1.5"
          >
            <Image
              src={item.image}
              alt=""
              width={36}
              height={36}
              className="object-contain"
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
