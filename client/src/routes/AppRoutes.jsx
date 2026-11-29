import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import PageFallback from "../components/common/PageFallback";
import HomePage from "../pages/shop/HomePage";
import AdminBannersPage from "../pages/admin/AdminBannersPage";
import AdminBannerFormPage from "../pages/admin/AdminBannerFormPage";

const LoginPage = lazy(() => import("../pages/shop/LoginPage"));
const RegisterPage = lazy(() => import("../pages/shop/RegisterPage"));
const ForgotPasswordPage = lazy(
  () => import("../pages/shop/ForgotPasswordPage"),
);
const ProductListPage = lazy(() => import("../pages/shop/ProductListPage"));
const ProductDetailPage = lazy(() => import("../pages/shop/ProductDetailPage"));
const CartPage = lazy(() => import("../pages/shop/CartPage"));
const CheckoutPage = lazy(() => import("../pages/shop/CheckoutPage"));
const CheckoutResultPage = lazy(
  () => import("../pages/shop/CheckoutResultPage"),
);
const AboutPage = lazy(() => import("../pages/shop/AboutPage"));

const CategoriesPage = lazy(() => import("../pages/shop/CategoriesPage"));
const DiscountsPage = lazy(() => import("../pages/shop/DiscountsPage"));
const ProfilePage = lazy(() => import("../pages/shop/ProfilePage"));
const OrderDetailPage = lazy(() => import("../pages/shop/OrderDetailPage"));
const NotFoundPage = lazy(() => import("../pages/shop/NotFoundPage"));

const AdminLayout = lazy(() => import("../layouts/AdminLayout"));
const AdminDashboardPage = lazy(
  () => import("../pages/admin/AdminDashboardPage"),
);
const AdminUsersPage = lazy(() => import("../pages/admin/AdminUsersPage"));
const AdminOrderDetailPage = lazy(
  () => import("../pages/admin/AdminOrderDetailPage"),
);
const AdminOrdersPage = lazy(() => import("../pages/admin/AdminOrdersPage"));
const AdminPrintPage = lazy(() => import("../pages/admin/AdminPrintPage"));
const AdminProductsPage = lazy(
  () => import("../pages/admin/AdminProductsPage"),
);
const AdminProductFormPage = lazy(
  () => import("../pages/admin/AdminProductFormPage"),
);
const AdminCategoriesPage = lazy(
  () => import("../pages/admin/AdminCategoriesPage"),
);
const AdminBrandsPage = lazy(() => import("../pages/admin/AdminBrandsPage"));
const AdminCouponsPage = lazy(() => import("../pages/admin/AdminCouponsPage"));
const AdminLoyaltyPage = lazy(() => import("../pages/admin/AdminLoyaltyPage"));
const AdminSettingsPage = lazy(
  () => import("../pages/admin/AdminSettingsPage"),
);
const AdminActivityPage = lazy(
  () => import("../pages/admin/AdminActivityPage"),
);
const AdminUserDetailPage = lazy(
  () => import("../pages/admin/AdminUserDetailPage"),
);
const AdminInventoryPage = lazy(
  () => import("../pages/admin/AdminInventoryPage"),
);
const AdminAboutPage = lazy(() => import("../pages/admin/AdminAboutPage"));
const AdminHomeAboutPage = lazy(
  () => import("../pages/admin/AdminHomeAboutPage"),
);

const AdminNotFoundPage = lazy(
  () => import("../pages/admin/AdminNotFoundPage"),
);

const AppRoutes = () => {
  return (
    <Routes>
      {/* ---------- فروشگاه (با هدر و فوتر) ---------- */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout/result" element={<CheckoutResultPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/discounts" element={<DiscountsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/orders/:id" element={<OrderDetailPage />} />
          <Route
            path="/my-orders"
            element={<Navigate to="/profile?tab=orders" replace />}
          />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* ---------- پنل ادمین (بدون هدر و فوتر سایت؛ هم‌سطح MainLayout) ---------- */}
      <Route element={<ProtectedRoute adminOnly />}>
        <Route
          path="/admin"
          element={
            <Suspense fallback={<PageFallback />}>
              <AdminLayout />
            </Suspense>
          }
        >
          <Route index element={<AdminDashboardPage />} />
          <Route path="orders" element={<AdminOrdersPage />} />
          <Route path="orders/:id" element={<AdminOrderDetailPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="users/:id" element={<AdminUserDetailPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="products/new" element={<AdminProductFormPage />} />
          <Route path="products/:id" element={<AdminProductFormPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="brands" element={<AdminBrandsPage />} />
          <Route path="coupons" element={<AdminCouponsPage />} />
          <Route path="loyalty" element={<AdminLoyaltyPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
          <Route path="activity" element={<AdminActivityPage />} />
          <Route path="inventory" element={<AdminInventoryPage />} />
          <Route path="/admin/banners" element={<AdminBannersPage />} />
          <Route path="pages/about" element={<AdminAboutPage />} />
          <Route path="/admin/banners/new" element={<AdminBannerFormPage />} />
          <Route path="/admin/banners/:id" element={<AdminBannerFormPage />} />
          <Route path="pages/about" element={<AdminAboutPage />} />
          <Route path="pages/home-about" element={<AdminHomeAboutPage />} />
          <Route path="*" element={<AdminNotFoundPage />} />
        </Route>

        <Route
          path="/admin/print"
          element={
            <Suspense fallback={<PageFallback />}>
              <AdminPrintPage />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
