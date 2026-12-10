"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories, products, type CategoryId } from "@/lib/products";
import { fa } from "@/lib/utils";
import { ProductCard } from "./product-card";

type Sort = "default" | "price-asc" | "price-desc";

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
      (p) => (active === "all" || p.category === active) && (q === "" || p.name.includes(q)),
    );
    if (sort === "price-asc") return [...items].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...items].sort((a, b) => b.price - a.price);
    return items;
  }, [active, query, sort]);

  const tabs: { id: CategoryId | "all"; label: string }[] = [
    { id: "all", label: "همه" },
    ...categories.map((c) => ({ id: c.id, label: c.label })),
  ];

  return (
    <div>
      {/* Category tabs: underline style, scrollable on phones */}
      <div className="no-scrollbar -mx-5 flex gap-7 overflow-x-auto border-b border-lego-line px-5 md:mx-0 md:px-0">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActive(t.id)}
            className={`relative shrink-0 pb-3 text-sm font-semibold transition-colors ${
              active === t.id ? "text-lego-ink" : "text-lego-muted hover:text-lego-ink"
            }`}
          >
            {t.label}
            {active === t.id && (
              <motion.span
                layoutId="tab-underline"
                className="absolute inset-x-0 -bottom-px h-0.5 bg-lego-ink"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-lego-muted">{fa(list.length)} ست</p>
        <div className="flex gap-3">
          <input
            type="search"
            placeholder="جستجو"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full bg-lego-gray px-5 py-2.5 text-sm outline-none ring-lego-ink transition focus:ring-1 sm:w-56"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-full bg-lego-gray px-4 py-2.5 text-sm outline-none"
            aria-label="مرتب‌سازی"
          >
            <option value="default">پیش‌فرض</option>
            <option value="price-asc">ارزان‌ترین</option>
            <option value="price-desc">گران‌ترین</option>
          </select>
        </div>
      </div>

      <motion.div layout className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-3 lg:gap-x-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <p className="mt-20 text-center text-lego-muted">ستی با این مشخصات پیدا نشد.</p>
      )}
    </div>
  );
}
