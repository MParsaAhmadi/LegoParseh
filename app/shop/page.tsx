import { ShopBrowser } from "@/components/shop-browser";

export const metadata = { title: "فروشگاه" };

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:py-16">
      <h1 className="text-5xl font-black tracking-tight md:text-7xl">همه‌ی ست‌ها</h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-lego-muted">
        با فیلتر دسته‌بندی، جستجو یا مرتب‌سازی، ست مورد نظرت رو پیدا کن.
      </p>
      <div className="mt-10">
        <ShopBrowser initialCategory={category} />
      </div>
    </div>
  );
}
