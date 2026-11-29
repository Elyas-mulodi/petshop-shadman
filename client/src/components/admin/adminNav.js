import {
  FileText,
  FolderTree,
  Gift,
  History,
  Images,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Tag,
  Ticket,
  Users,
  Warehouse,
} from "lucide-react";

export const ADMIN_NAV = [
  {
    title: "نمای کلی",
    items: [{ to: "/admin", label: "داشبورد", icon: LayoutDashboard, ready: true }],
  },
  {
    title: "فروش",
    items: [
      { to: "/admin/orders", label: "سفارش‌ها", icon: ShoppingCart, ready: true },
      { to: "/admin/coupons", label: "کدهای تخفیف", icon: Ticket, ready: true },
      { to: "/admin/loyalty", label: "باشگاه مشتریان", icon: Gift, ready: true },
    ],
  },
  {
    title: "کاتالوگ",
    items: [
      { to: "/admin/products", label: "محصولات", icon: Package, ready: true },
      { to: "/admin/categories", label: "دسته‌بندی‌ها", icon: FolderTree, ready: true },
      { to: "/admin/brands", label: "برندها", icon: Tag, ready: true },
      { to: "/admin/inventory", label: "موجودی", icon: Warehouse, ready: true },
    ],
  },
  {
    title: "مشتریان",
    items: [{ to: "/admin/users", label: "کاربران", icon: Users, ready: true }],
  },
  {
    title: "سیستم",
    items: [
      { to: "/admin/banners", label: "بنرها", icon: Images, ready: true },
      { to: "/admin/pages/about", label: "صفحه‌ی درباره‌ی ما", icon: FileText, ready: true },
      { to: "/admin/pages/home-about", label: "درباره‌ی ما (صفحه‌ی اصلی)", icon: FileText, ready: true },
      { to: "/admin/settings", label: "تنظیمات", icon: Settings, ready: true },
      { to: "/admin/activity", label: "لاگ فعالیت", icon: History, ready: true },
    ],
  },
];