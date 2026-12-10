import { ShopBrowser } from "@/components/shop-browser";
import { SectionTitle } from "@/components/section-title";

export const metadata = { title: "فروشگاه" };

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:py-14">
      <SectionTitle
        eyebrow="فروشگاه"
        title="همه‌ی ست‌ها"
        text="با فیلتر دسته‌بندی، جستجو یا مرتب‌سازی، ست مورد نظرت رو پیدا کن."
      />
      <div className="mt-8 md:mt-10">
        <ShopBrowser initialCategory={category} />
      </div>
    </div>
  );
}
