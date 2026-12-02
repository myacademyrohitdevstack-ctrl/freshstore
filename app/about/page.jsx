"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HeartHandshake, Leaf, ShieldCheck, Truck } from "lucide-react";
import Button from "@/components/ui/Button";
import { EASE_SMOOTH, fadeInUp, scrollViewport, staggerContainer } from "@/lib/animations";

function CountUp({ target, suffix = "" }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let frame = 0;
    const totalFrames = 32;
    const id = setInterval(() => {
      frame++;
      setVal(Math.round((target * frame) / totalFrames));
      if (frame >= totalFrames) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [target]);
  return (
    <span>
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

const VALUES = [
  {
    icon: Leaf,
    title: "Harvested at Dawn",
    desc: "We partner directly with local Punjab & Himachal farms so greens reach your kitchen the same morning.",
  },
  {
    icon: Truck,
    title: "Zero-Emission Riders",
    desc: "Our neighborhood electric scooters glide quietly through your street in under 30 minutes.",
  },
  {
    icon: HeartHandshake,
    title: "Fair to Farmers",
    desc: "Transparent daily farm-gate pricing ensures growers earn more while your basket stays affordable.",
  },
  {
    icon: ShieldCheck,
    title: "Clean & Tested",
    desc: "Every batch of milk, honey, and produce is checked daily for freshness before hitting our shelves.",
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 py-10 pb-24 space-y-14">
      <section className="rounded-[28px] bg-gradient-to-br from-[#E8F7EE] to-[#FFFFFF] border border-[#CFEAD9] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-card">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#1B8A4A] border border-[#CFEAD9]">
            Our Neighborhood Story
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#1F2D26]">
            Bringing the warmth of a bright morning market to your doorstep.
          </h1>
          <p className="text-sm sm:text-base text-[#5B6B63] leading-relaxed">
            FreshCart started in Mohali with a simple promise: groceries shouldn&apos;t sit in cold warehouses for days. We run a clean, friendly neighborhood store powered by local growers and fast electric delivery.
          </p>
          <Link href="/products" className="inline-block pt-1">
            <Button size="lg">Explore our fresh aisles</Button>
          </Link>
        </div>
        <div className="lg:col-span-5 flex justify-center">
          <Image
            src="/images/illustrations/hero-basket.svg"
            alt="FreshCart neighborhood market basket"
            width={320}
            height={260}
          />
        </div>
      </section>

      {/* Count-up stats strip */}
      <section className="grid grid-cols-3 gap-4 bg-white rounded-[24px] border border-[#E5EDE8] p-6 sm:p-8 shadow-card text-center">
        <div>
          <p className="font-heading text-2xl sm:text-4xl font-bold text-[#22A559]">
            <CountUp target={14500} suffix="+" />
          </p>
          <p className="text-xs sm:text-sm text-[#5B6B63] mt-1">
            Happy neighborhood families
          </p>
        </div>
        <div>
          <p className="font-heading text-2xl sm:text-4xl font-bold text-[#FF8A3D]">
            <CountUp target={420} suffix="+" />
          </p>
          <p className="text-xs sm:text-sm text-[#5B6B63] mt-1">
            Curated farm & pantry products
          </p>
        </div>
        <div>
          <p className="font-heading text-2xl sm:text-4xl font-bold text-[#1F2D26]">
            <CountUp target={6} suffix=" yrs" />
          </p>
          <p className="text-xs sm:text-sm text-[#5B6B63] mt-1">
            Serving Mohali & Chandigarh
          </p>
        </div>
      </section>

      {/* Values */}
      <motion.section
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {VALUES.map((v) => {
          const Icon = v.icon;
          return (
            <motion.div
              key={v.title}
              variants={fadeInUp}
              transition={{ ease: EASE_SMOOTH }}
              className="bg-white rounded-[24px] p-5 border border-[#E5EDE8] shadow-card space-y-3"
            >
              <span className="w-11 h-11 rounded-2xl bg-[#E8F7EE] text-[#22A559] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <h2 className="font-heading text-base font-bold text-[#1F2D26]">
                {v.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#5B6B63] leading-relaxed">
                {v.desc}
              </p>
            </motion.div>
          );
        })}
      </motion.section>

      {/* Owner note */}
      <section className="rounded-[24px] bg-[#FFF1E6] border border-[#FFD6B8] p-6 sm:p-8 text-center max-w-3xl mx-auto space-y-2">
        <p className="font-heading text-lg font-bold text-[#1F2D26]">
          &ldquo;If we wouldn&apos;t serve it at our own family breakfast table, it never goes into your crate.&rdquo;
        </p>
        <p className="text-xs font-semibold text-[#D96014]">
          — Gursharan & Ananya, Founders of FreshCart
        </p>
      </section>
    </div>
  );
}
