export type Category = {
  slug: string;
  name: string;
  latin: string;
  count: number;
  description: string;
  examples: readonly string[];
};

export const CATEGORIES: readonly Category[] = [
  {
    slug: "sms",
    name: "پیامک",
    latin: "SMS",
    count: 20,
    description: "پنل‌های پیامکی برای ارسال پیامک تکی، خدماتی و تبلیغاتی.",
    examples: ["کاوه‌نگار", "فراز اس‌ام‌اس", "SMS.ir"],
  },
  {
    slug: "payment",
    name: "پرداخت",
    latin: "Payment",
    count: 10,
    description: "درگاه‌های پرداخت آنلاین و سرویس‌های تجارت الکترونیک.",
    examples: ["زرین‌پال", "پی‌پینگ", "زیبال"],
  },
  {
    slug: "ai",
    name: "هوش مصنوعی",
    latin: "AI",
    count: 10,
    description: "مدل‌های زبانی و APIهای هوش مصنوعی برای ساخت دستیارها.",
    examples: ["avalai", "gapgpt", "hibana"],
  },
  {
    slug: "cloud",
    name: "ابر",
    latin: "Cloud",
    count: 4,
    description: "زیرساخت ابری، سرور مجازی و سرویس‌های میزبانی.",
    examples: ["ابراروان", "همراه‌وش", "لیارا"],
  },
  {
    slug: "identity",
    name: "هویت",
    latin: "Identity",
    count: 3,
    description: "احراز هویت، استعلام‌های ثبت‌احوال و امضای دیجیتال.",
    examples: ["api.ir", "المزا", "فینوتک"],
  },
  {
    slug: "crypto",
    name: "رمزارز",
    latin: "Crypto",
    count: 3,
    description: "صرافی‌ها و APIهای بازار رمزارز برای معامله و دادهٔ قیمت.",
    examples: ["نوبیتکس", "والکس", "ارزدیجیتال"],
  },
  {
    slug: "messaging",
    name: "پیام‌رسان",
    latin: "Messaging",
    count: 2,
    description: "پیام‌رسان‌ها و بات‌های گفت‌وگو برای کسب‌وکارها.",
    examples: ["بله", "یونیوم"],
  },
  {
    slug: "ecommerce",
    name: "فروشگاهی",
    latin: "E-commerce",
    count: 1,
    description: "پلتفرم‌های فروش آنلاین و ساخت فروشگاه اینترنتی.",
    examples: ["جاباما"],
  },
  {
    slug: "logistics",
    name: "حمل‌ونقل",
    latin: "Logistics",
    count: 1,
    description: "ارسال مرسوله و رهگیری لجستیک.",
    examples: ["تیپاکس"],
  },
  {
    slug: "map",
    name: "نقشه",
    latin: "Map",
    count: 1,
    description: "سرویس‌های نقشه، مسیریابی و داده‌های مکانی.",
    examples: ["نشان"],
  },
] as const;

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)] ?? digit);
}

export function serviceCountLabel(count: number): string {
  return count === 1 ? "۱ سرویس" : `${toPersianDigits(count)} سرویس`;
}

export function categoryHref(category: Pick<Category, "slug">): string {
  return `/categories/${category.slug}.md`;
}
