import {
  Smartphone,
  Laptop,
  Watch,
  Headphones,
  Camera,
  Tv,
  Car,
  Footprints,
  ShoppingBag,
  Gamepad2,
  Package,
  type LucideIcon,
} from "lucide-react";

interface CategoryRule {
  icon: LucideIcon;
  keywords: string[];
}

// Case-insensitive match against both Arabic and English keywords.
// Fixed brand gradient background (bg-gold-diagonal) is applied uniformly
// wherever these icons render — never varied per product.
const CATEGORY_RULES: CategoryRule[] = [
  {
    icon: Smartphone,
    keywords: [
      "phone", "iphone", "samsung", "galaxy", "pixel", "smartphone",
      "موبايل", "تليفون", "ايفون", "جالاكسي",
    ],
  },
  {
    icon: Laptop,
    keywords: ["laptop", "macbook", "notebook", "لابتوب", "لاب توب"],
  },
  {
    icon: Watch,
    keywords: ["watch", "ساعة"],
  },
  {
    icon: Headphones,
    keywords: [
      "headphone", "airpods", "earbuds", "سماعة", "سماعات",
    ],
  },
  {
    icon: Camera,
    keywords: ["camera", "كاميرا"],
  },
  {
    icon: Tv,
    keywords: ["tv", "television", "تلفزيون", "شاشة"],
  },
  {
    icon: Car,
    keywords: ["car", "سيارة", "عربية"],
  },
  {
    icon: Footprints,
    keywords: ["shoe", "جزمة", "sneaker", "حذاء"],
  },
  {
    icon: ShoppingBag,
    keywords: ["bag", "شنطة", "حقيبة"],
  },
  {
    icon: Gamepad2,
    keywords: ["console", "playstation", "xbox", "بلايستيشن", "اكس بوكس"],
  },
];

export function getCategoryIcon(productName: string): LucideIcon {
  const normalized = productName.toLowerCase();
  for (const rule of CATEGORY_RULES) {
    if (rule.keywords.some((kw) => normalized.includes(kw.toLowerCase()))) {
      return rule.icon;
    }
  }
  return Package; // generic fallback
}
