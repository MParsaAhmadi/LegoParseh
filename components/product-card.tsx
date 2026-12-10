import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";
import { fa } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-lego-gray">
        {product.image && (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 50vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
          />
        )}
        {product.isNew && (
          <span className="absolute start-3 top-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-lego-red">
            جدید
          </span>
        )}
        {!product.inStock && (
          <span className="absolute start-3 top-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-lego-muted">
            ناموجود
          </span>
        )}
      </div>
      <div className="mt-4 px-1">
        <h3 className="text-[15px] font-bold leading-snug">{product.name}</h3>
        <p className="mt-1 text-xs text-lego-muted">
          {fa(product.pieces)} قطعه · {product.ages}
        </p>
        <p className="mt-2 text-sm font-extrabold">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
