import Link from "next/link";
import { ProductArt } from "./brick";
import { categories, formatPrice, type Product } from "@/lib/products";
import { fa } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const category = categories.find((c) => c.id === product.category);

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-lego-ink/5 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
    >
      <div className="stud-bg relative flex h-56 items-end justify-center pb-6">
        {product.isNew && (
          <span className="absolute start-4 top-4 rounded-full bg-lego-red px-3 py-1 text-xs font-bold text-white">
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
        <span className="text-xs font-extrabold" style={{ color: category?.color }}>
          {category?.label}
        </span>
        <h3 className="mt-1 text-lg font-extrabold leading-snug">{product.name}</h3>
        <p className="mt-1 text-sm text-lego-ink/60">
          {fa(product.pieces)} قطعه · سن {product.ages}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-black">{formatPrice(product.price)}</span>
          <span className="text-sm font-bold text-lego-orange">
            ★ {fa(product.rating, { minimumFractionDigits: 1 })}
          </span>
        </div>
      </div>
    </Link>
  );
}
