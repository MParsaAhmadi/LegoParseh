import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductArt } from "@/components/brick";
import { AddToCart } from "@/components/add-to-cart";
import { Reveal } from "@/components/reveal";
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
    <div className="mx-auto max-w-6xl px-5 py-8 md:py-14">
      <nav className="text-sm text-lego-ink/60">
        <Link href="/shop" className="hover:text-lego-red">فروشگاه</Link>
        <span className="mx-2">/</span>
        <span>{category?.label}</span>
      </nav>

      <div className="mt-6 grid gap-10 md:mt-8 md:grid-cols-2 md:gap-12">
        <Reveal>
          <div className="stud-bg group flex h-[340px] items-end justify-center rounded-[2rem] border-2 border-lego-ink/5 pb-12 md:h-[460px] md:pb-14">
            <ProductArt colors={product.colors} className="scale-125" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <span className="text-sm font-extrabold" style={{ color: category?.color }}>
            {category?.label}
          </span>
          <h1 className="mt-2 text-3xl leading-tight font-black md:text-4xl">{product.name}</h1>
          <p className="mt-5 text-base leading-8 text-lego-ink/70 md:text-lg md:leading-9">{product.description}</p>

          <dl className="mt-8 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <dt className="text-xs text-lego-ink/60">تعداد قطعه</dt>
              <dd className="mt-1 font-black">{fa(product.pieces)}</dd>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <dt className="text-xs text-lego-ink/60">رده‌ی سنی</dt>
              <dd className="mt-1 font-black">{product.ages}</dd>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <dt className="text-xs text-lego-ink/60">امتیاز</dt>
              <dd className="mt-1 font-black text-lego-orange">
                ★ {fa(product.rating, { minimumFractionDigits: 1 })}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <span className="text-3xl font-black">{formatPrice(product.price)}</span>
            <span
              className={`rounded-full px-3 py-1 text-sm font-bold ${
                product.inStock ? "bg-green-100 text-lego-green" : "bg-lego-ink/10 text-lego-ink/60"
              }`}
            >
              {product.inStock ? "موجود در فروشگاه" : "ناموجود"}
            </span>
          </div>

          <div className="mt-8">
            <AddToCart disabled={!product.inStock} />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
