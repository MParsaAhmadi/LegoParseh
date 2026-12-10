"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Brick } from "./brick";

// Listed bottom → top. The bottom brick drops first.
const tower = [
  { color: "#006cb7", studs: 4 },
  { color: "#ffd500", studs: 2 },
  { color: "#e3000b", studs: 4 },
  { color: "#00963f", studs: 3 },
  { color: "#ff8c1a", studs: 2 },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

const stats = [
  { value: "۱۲۰۰+", label: "ست در فروشگاه" },
  { value: "۵۰۰۰+", label: "مشتری راضی" },
  { value: "۴.۹", label: "امتیاز مشتریان" },
];

export function Hero() {
  return (
    <section className="stud-bg relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full bg-lego-yellow px-4 py-1.5 text-sm font-bold"
          >
            <span className="size-2.5 rounded-full bg-lego-red" />
            فروشگاه تخصصی لگو
          </motion.span>

          <motion.h1 variants={item} className="mt-5 text-4xl leading-tight font-black md:text-6xl">
            ساختن رو از <span className="text-lego-red">امروز</span> شروع کن
          </motion.h1>

          <motion.p variants={item} className="mt-5 max-w-lg text-lg leading-8 text-lego-ink/70">
            از ست‌های کوچک تا ساختنی‌های حرفه‌ای؛ برای بچه‌ها، نوجوان‌ها و طرفداران
            حرفه‌ای لگو.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <Link href="/shop" className="btn-lego">
              مشاهده فروشگاه
            </Link>
            <Link href="/about" className="btn-lego btn-ghost">
              درباره ما
            </Link>
          </motion.div>

          <motion.dl variants={item} className="mt-12 grid max-w-md grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white p-4 shadow-sm">
                <dt className="text-xs text-lego-ink/60">{s.label}</dt>
                <dd className="mt-1 text-2xl font-black text-lego-blue">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Animated brick tower */}
        <div className="relative flex h-[440px] items-end justify-center">
          <motion.div
            className="flex flex-col-reverse items-center"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
          >
            {tower.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: -340, rotate: i % 2 ? 8 : -8 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.4 + i * 0.25 }}
              >
                <Brick color={b.color} studs={b.studs} />
              </motion.div>
            ))}
          </motion.div>
          <div className="absolute bottom-0 h-5 w-72 rounded-[50%] bg-lego-ink/10 blur-md" />
        </div>
      </div>
    </section>
  );
}
