import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { categories, formatPrice, getProduct, products } from "@/lib/products";
import { fa } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: getProduct(slug)?.name ?? "محصول" };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = categories.find((c) => c.id === product.category);

  return (
    <div className="mx-auto max-w-6xl px-5 pt-8 pb-16 md:pt-16">
      <nav className="text-sm text-lego-muted">
        <Link href="/shop" className="hover:text-lego-ink">فروشگاه</Link>
        <span className="mx-2">/</span>
        <span>{category?.label}</span>
      </nav>

      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-20">
        <div className="anim-snap relative aspect-square overflow-hidden rounded-[2rem] bg-lego-gray">
          {product.image && (
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          )}
        </div>

        <div className="anim-rise md:pt-6" style={{ "--delay": "0.15s" } as React.CSSProperties}>
          <h1 className="text-4xl leading-tight font-black tracking-tight md:text-5xl">{product.name}</h1>
          <p className="mt-4 text-2xl font-extrabold">{formatPrice(product.price)}</p>
          <p className="mt-2 text-sm text-lego-muted">
            {product.inStock ? "موجود در فروشگاه" : "ناموجود"}
          </p>

          <div className="mt-8">
            <AddToCart disabled={!product.inStock} />
          </div>

          <p className="mt-10 leading-8 text-lego-muted">{product.description}</p>

          <dl className="mt-10 divide-y divide-lego-line border-y border-lego-line text-sm">
            {[
              ["تعداد قطعه", fa(product.pieces)],
              ["رده‌ی سنی", product.ages],
              ["دسته", category?.label ?? ""],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between py-4">
                <dt className="text-lego-muted">{k}</dt>
                <dd className="font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
