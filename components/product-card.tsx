import Image from "next/image";
import Link from "next/link";
import { ProductArt } from "./brick";
import { categories, formatPrice, type Product } from "@/lib/products";
import { fa } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const category = categories.find((c) => c.id === product.category);

  return (
    <Link href={`/shop/${product.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-lego-gray">
        {product.isNew && (
          <span className="absolute start-3 top-3 z-10 rounded-full bg-lego-red px-3 py-1 text-xs font-bold text-white">
            جدید
          </span>
        )}
        {!product.inStock && (
          <span className="absolute start-3 top-3 z-10 rounded-full bg-lego-ink px-3 py-1 text-xs font-bold text-white">
            ناموجود
          </span>
        )}
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 46vw, 78vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-end justify-center pb-10">
            <ProductArt colors={product.colors} className="transition duration-500 group-hover:scale-105" />
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <span className="text-xs font-bold text-lego-muted">{category?.label}</span>
        <h3 className="mt-1 text-lg leading-snug font-extrabold group-hover:underline">{product.name}</h3>
        <p className="mt-1 text-sm text-lego-muted">
          {fa(product.pieces)} قطعه · سن {product.ages}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-black">{formatPrice(product.price)}</span>
          <span className="text-sm font-bold text-lego-orange">
            ★ {fa(product.rating, { minimumFractionDigits: 1 })}
          </span>
        </div>
      </div>
    </Link>
  );
}
