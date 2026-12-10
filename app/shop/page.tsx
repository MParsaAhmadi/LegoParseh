import { ShopBrowser } from "@/components/shop-browser";

export const metadata = { title: "فروشگاه" };

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 pb-16 md:pt-16">
      <h1 className="text-5xl font-black tracking-tight md:text-6xl">فروشگاه</h1>
      <div className="mt-10">
        <ShopBrowser initialCategory={category} />
      </div>
    </div>
  );
}
