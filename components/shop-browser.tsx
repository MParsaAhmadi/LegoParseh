"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories, products, type CategoryId } from "@/lib/products";
import { fa } from "@/lib/utils";
import { ProductCard } from "./product-card";

type Sort = "default" | "price-asc" | "price-desc" | "rating";

export function ShopBrowser({ initialCategory }: { initialCategory?: string }) {
  const startCategory = categories.some((c) => c.id === initialCategory)
    ? (initialCategory as CategoryId)
    : "all";

  const [active, setActive] = useState<CategoryId | "all">(startCategory);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("default");

  const list = useMemo(() => {
    const q = query.trim();
    const items = products.filter(
      (p) =>
        (active === "all" || p.category === active) && (q === "" || p.name.includes(q)),
    );
    switch (sort) {
      case "price-asc":
        return [...items].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...items].sort((a, b) => b.price - a.price);
      case "rating":
        return [...items].sort((a, b) => b.rating - a.rating);
      default:
        return items;
    }
  }, [active, query, sort]);

  return (
    <div>
      <div className="flex flex-col gap-4">
        {/* Category chips: horizontal scroll on mobile, wrap on desktop */}
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
          <Chip active={active === "all"} onClick={() => setActive("all")}>
            همه
          </Chip>
          {categories.map((c) => (
            <Chip key={c.id} active={active === c.id} onClick={() => setActive(c.id)} color={c.color}>
              {c.label}
            </Chip>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="search"
            placeholder="جستجوی ست..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-2xl border-2 border-lego-ink/10 bg-white px-4 py-3 outline-none transition focus:border-lego-blue sm:flex-1"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="w-full rounded-2xl border-2 border-lego-ink/10 bg-white px-4 py-3 outline-none focus:border-lego-blue sm:w-64"
          >
            <option value="default">مرتب‌سازی: پیش‌فرض</option>
            <option value="price-asc">ارزان‌ترین</option>
            <option value="price-desc">گران‌ترین</option>
            <option value="rating">بیشترین امتیاز</option>
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm font-bold text-lego-ink/60">{fa(list.length)} ست پیدا شد</p>

      <motion.div layout className="mt-5 grid gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <div className="mt-16 text-center text-lego-ink/60">
          ستی با این مشخصات پیدا نشد. فیلترها رو تغییر بده.
        </div>
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
  color,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
        active
          ? "border-lego-ink bg-lego-ink text-white"
          : "border-transparent bg-white shadow-sm hover:border-lego-ink/20"
      }`}
      style={!active && color ? { boxShadow: `inset 0 -3px 0 ${color}` } : undefined}
    >
      {children}
    </button>
  );
}
