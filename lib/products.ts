import { fa } from "./utils";

// Placeholder data. Replace with real products later.

export type CategoryId = "city" | "space" | "technic" | "friends" | "ninjago" | "creator";

export type Category = {
  id: CategoryId;
  label: string;
  description: string;
  color: string;
};

export const categories: Category[] = [
  { id: "city", label: "شهر", description: "ساختن شهر، ایستگاه و ماشین‌های واقعی", color: "#006cb7" },
  { id: "space", label: "فضا", description: "موشک، ایستگاه فضایی و سفر به ستاره‌ها", color: "#1b1b1f" },
  { id: "technic", label: "تکنیک", description: "مکانیک، چرخ‌دنده و موتورهای واقعی", color: "#ff8c1a" },
  { id: "friends", label: "فرندز", description: "کافه، خانه‌ی ساحلی و دوستای دوست‌داشتنی", color: "#ff6fae" },
  { id: "ninjago", label: "نینجا", description: "نبرد، اژدها و ماجراجویی", color: "#00963f" },
  { id: "creator", label: "ساخت آزاد", description: "هر چیزی که تصورش رو داری بساز", color: "#ffd500" },
];

export type Product = {
  slug: string;
  name: string;
  image?: string; // public path; products without an image use a brick illustration
  category: CategoryId;
  price: number; // تومان
  pieces: number;
  ages: string;
  rating: number;
  inStock: boolean;
  isNew?: boolean;
  featured?: boolean;
  colors: string[];
  description: string;
};

export const products: Product[] = [
  {
    slug: "fire-station",
    image: "/images/products/fire-station.jpg",
    name: "ایستگاه آتش‌نشانی شهر",
    category: "city",
    price: 890000,
    pieces: 520,
    ages: "۶+",
    rating: 4.8,
    inStock: true,
    featured: true,
    colors: ["#e3000b", "#ffd500", "#006cb7"],
    description: "یک ایستگاه آتش‌نشانی کامل با ماشین امدادی، نردبان و ایستگاه فرماندهی. نمونه‌ی متن محصول.",
  },
  {
    slug: "city-truck",
    image: "/images/products/city-truck.jpg",
    name: "کامیون حمل‌ونقل شهری",
    category: "city",
    price: 540000,
    pieces: 350,
    ages: "۵+",
    rating: 4.5,
    inStock: true,
    colors: ["#ffd500", "#006cb7"],
    description: "کامیون بزرگ با تریلر قابل جدا شدن. نمونه‌ی متن محصول.",
  },
  {
    slug: "moon-rocket",
    image: "/images/products/moon-rocket.jpg",
    name: "موشک ماه‌نورد",
    category: "space",
    price: 1290000,
    pieces: 612,
    ages: "۷+",
    rating: 4.9,
    inStock: true,
    isNew: true,
    featured: true,
    colors: ["#1b1b1f", "#f4f4f4", "#e3000b"],
    description: "موشکی با سه مرحله‌ی پرتاب و فرودگر ماه. نمونه‌ی متن محصول.",
  },
  {
    slug: "space-station",
    image: "/images/products/space-station.jpg",
    name: "ایستگاه فضایی مداری",
    category: "space",
    price: 2450000,
    pieces: 1050,
    ages: "۱۰+",
    rating: 4.7,
    inStock: false,
    colors: ["#f4f4f4", "#006cb7", "#ff8c1a"],
    description: "ایستگاه فضایی با بازوی رباتیک و ماژول‌های آزمایشگاهی. نمونه‌ی متن محصول.",
  },
  {
    slug: "technic-race-car",
    image: "/images/products/technic-race-car.jpg",
    name: "ماشین مسابقه‌ی تکنیک",
    category: "technic",
    price: 1100000,
    pieces: 420,
    ages: "۸+",
    rating: 4.6,
    inStock: true,
    colors: ["#ff8c1a", "#1b1b1f"],
    description: "ماشین مسابقه با فرمان کار و سیستم تعلیق واقعی. نمونه‌ی متن محصول.",
  },
  {
    slug: "technic-crane",
    image: "/images/products/technic-crane.jpg",
    name: "جرثقیل تکنیک",
    category: "technic",
    price: 3150000,
    pieces: 1200,
    ages: "۱۱+",
    rating: 4.9,
    inStock: true,
    featured: true,
    colors: ["#ffd500", "#1b1b1f"],
    description: "جرثقیل قابل کنترل با بوم متحرک و چرخ‌دنده‌های واقعی. نمونه‌ی متن محصول.",
  },
  {
    slug: "friends-cafe",
    image: "/images/products/friends-cafe.jpg",
    name: "کافه‌ی دوستی",
    category: "friends",
    price: 680000,
    pieces: 330,
    ages: "۶+",
    rating: 4.4,
    inStock: true,
    colors: ["#ff6fae", "#ffd500"],
    description: "کافه‌ی رنگی با میز، صندلی و آشپزخانه. نمونه‌ی متن محصول.",
  },
  {
    slug: "beach-house",
    image: "/images/products/beach-house.jpg",
    name: "خانه‌ی ساحلی",
    category: "friends",
    price: 1490000,
    pieces: 760,
    ages: "۷+",
    rating: 4.7,
    isNew: true,
    inStock: true,
    colors: ["#006cb7", "#ff6fae"],
    description: "خانه‌ی ساحلی دو طبقه با استخر و قایق. نمونه‌ی متن محصول.",
  },
  {
    slug: "dragon-temple",
    image: "/images/products/dragon-temple.jpg",
    name: "معبد اژدها",
    category: "ninjago",
    price: 1950000,
    pieces: 960,
    ages: "۹+",
    rating: 4.8,
    inStock: true,
    featured: true,
    colors: ["#00963f", "#e3000b"],
    description: "معبدی با مجسمه‌ی اژدها و تله‌های مخفی. نمونه‌ی متن محصول.",
  },
  {
    slug: "ninja-mech",
    image: "/images/products/ninja-mech.jpg",
    name: "ربات نینجا",
    category: "ninjago",
    price: 420000,
    pieces: 280,
    ages: "۶+",
    rating: 4.3,
    inStock: true,
    colors: ["#1b1b1f", "#00963f"],
    description: "ربات کوچک نینجا با سلاح‌های قابل تعویض. نمونه‌ی متن محصول.",
  },
  {
    slug: "creator-3in1",
    image: "/images/products/creator-3in1.jpg",
    name: "جعبه‌ی خلاقیت ۳ در ۱",
    category: "creator",
    price: 380000,
    pieces: 230,
    ages: "۵+",
    rating: 4.5,
    inStock: true,
    colors: ["#e3000b", "#006cb7", "#ffd500"],
    description: "با یک جعبه، سه مدل مختلف بساز. نمونه‌ی متن محصول.",
  },
  {
    slug: "forest-animals",
    image: "/images/products/forest-animals.jpg",
    name: "حیوانات جنگل",
    category: "creator",
    price: 620000,
    pieces: 450,
    ages: "۶+",
    rating: 4.6,
    inStock: true,
    colors: ["#00963f", "#ff8c1a", "#ffd500"],
    description: "مجموعه‌ای از حیوانات جنگلی برای ساخت و بازی. نمونه‌ی متن محصول.",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(price: number) {
  return `${fa(price)} تومان`;
}
