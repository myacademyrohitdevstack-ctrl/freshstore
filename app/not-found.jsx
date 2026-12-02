"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { floatSine } from "@/lib/animations";

export default function NotFoundPage() {
  return (
    <div className="min-h-[75dvh] flex flex-col items-center justify-center px-4 py-16 text-center space-y-5">
      <motion.div variants={floatSine} animate="animate">
        <Image
          src="/images/illustrations/empty-404.svg"
          alt="Empty aisle 404"
          width={240}
          height={200}
        />
      </motion.div>
      <div className="space-y-2">
        <span className="inline-flex rounded-full bg-[#E8F7EE] text-[#1B8A4A] px-3 py-1 text-xs font-bold">
          404 · Aisle Not Found
        </span>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#1F2D26]">
          Oops, this aisle is empty
        </h1>
        <p className="text-sm text-[#5B6B63] max-w-sm mx-auto">
          The page you&apos;re looking for might have moved or been restocked elsewhere.
        </p>
      </div>
      <Link href="/">
        <Button size="lg">Back to home</Button>
      </Link>
    </div>
  );
}
