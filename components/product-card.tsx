import Link from "next/link";
import { ProductArt } from "./brick";
import { categories, formatPrice, type Product } from "@/lib/products";
import { fa } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const category = categories.find((c) => c.id === product.category);
  const tint = product.colors[0];

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-lego-ink/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
    >
      <div
        className="relative flex h-56 items-end justify-center overflow-hidden pb-8 md:h-60"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 35%, ${tint}38, transparent 68%), radial-gradient(circle, rgba(27,27,31,.08) 3px, transparent 4px)`,
          backgroundSize: "100% 100%, 28px 28px",
          backgroundColor: "#f6f3ec",
        }}
      >
        {product.isNew && (
          <span className="absolute start-4 top-4 rounded-full bg-lego-red px-3 py-1 text-xs font-bold text-white shadow-[0_2px_0_0_#9a0008]">
            جدید
          </span>
        )}
        {!product.inStock && (
          <span className="absolute start-4 top-4 rounded-full bg-lego-ink px-3 py-1 text-xs font-bold text-white">
            ناموجود
          </span>
        )}
        <ProductArt colors={product.colors} />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="inline-flex items-center gap-2 text-xs font-bold text-lego-ink/60">
          <span className="size-2 rounded-full" style={{ background: category?.color }} />
          {category?.label}
        </span>
        <h3 className="mt-2 text-lg leading-snug font-extrabold">{product.name}</h3>
        <p className="mt-1 text-sm text-lego-ink/60">
          {fa(product.pieces)} قطعه · سن {product.ages}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div>
            <span className="block font-black">{formatPrice(product.price)}</span>
            <span className="text-xs font-bold text-lego-orange">
              ★ {fa(product.rating, { minimumFractionDigits: 1 })}
            </span>
          </div>
          <span
            aria-hidden
            className="grid size-11 place-items-center rounded-2xl bg-lego-ink text-xl text-white shadow-[0_4px_0_0_#000] transition duration-200 group-hover:bg-lego-red group-hover:shadow-[0_4px_0_0_#9a0008]"
          >
            +
          </span>
        </div>
      </div>
    </Link>
  );
}
