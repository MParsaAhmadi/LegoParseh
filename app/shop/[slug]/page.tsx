import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductArt } from "@/components/brick";
import { AddToCart } from "@/components/add-to-cart";
import { categories, formatPrice, getProduct, products } from "@/lib/products";
import { fa } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product?.name ?? "محصول" };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = categories.find((c) => c.id === product.category);

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:py-16">
      <nav className="text-sm font-bold text-lego-muted">
        <Link href="/shop" className="hover:text-lego-ink">فروشگاه</Link>
        <span className="mx-2">/</span>
        <span>{category?.label}</span>
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-lego-gray">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-end justify-center pb-20">
              <ProductArt colors={product.colors} className="scale-125" />
            </div>
          )}
        </div>

        <div className="md:py-4">
          <p className="text-sm font-extrabold text-lego-red">{category?.label}</p>
          <h1 className="mt-2 text-4xl leading-tight font-black tracking-tight md:text-5xl">{product.name}</h1>
          <p className="mt-3 text-sm font-bold">
            <span className="text-lego-orange">★ {fa(product.rating, { minimumFractionDigits: 1 })}</span>
            <span className="mx-2 text-lego-muted">·</span>
            <span className={product.inStock ? "text-lego-green" : "text-lego-muted"}>
              {product.inStock ? "موجود در فروشگاه" : "ناموجود"}
            </span>
          </p>

          <p className="mt-6 text-3xl font-black">{formatPrice(product.price)}</p>

          <div className="mt-6">
            <AddToCart disabled={!product.inStock} />
          </div>

          <p className="mt-8 text-lg leading-8 text-lego-muted">{product.description}</p>

          <dl className="mt-8 divide-y divide-black/10 border-y border-black/10">
            {[
              ["تعداد قطعه", fa(product.pieces)],
              ["رده‌ی سنی", product.ages],
              ["دسته", category?.label ?? ""],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between py-4">
                <dt className="font-bold text-lego-muted">{k}</dt>
                <dd className="font-extrabold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
