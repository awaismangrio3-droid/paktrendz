import { Outlet, createRootRoute, createRoute } from "@tanstack/react-router";
import { type ComponentType, Suspense, lazy } from "react";
import Layout from "./components/layout/Layout";

// Lazy-load pages
const HomePage = () =>
  import("./pages/Home").then((m) => ({ default: m.default }));
const ProductsPage = () =>
  import("./pages/Products").then((m) => ({ default: m.default }));
const ProductDetailPage = () =>
  import("./pages/ProductDetail").then((m) => ({ default: m.default }));
const CartPage = () =>
  import("./pages/Cart").then((m) => ({ default: m.default }));
const CheckoutPage = () =>
  import("./pages/Checkout").then((m) => ({ default: m.default }));
const OrderConfirmationPage = () =>
  import("./pages/OrderConfirmation").then((m) => ({ default: m.default }));
const AccountPage = () =>
  import("./pages/Account").then((m) => ({ default: m.default }));
const AccountOrdersPage = () =>
  import("./pages/AccountOrders").then((m) => ({ default: m.default }));
const AccountOrderDetailPage = () =>
  import("./pages/AccountOrderDetail").then((m) => ({ default: m.default }));
const AccountSettingsPage = () =>
  import("./pages/AccountSettings").then((m) => ({ default: m.default }));
const AccountWishlistPage = () =>
  import("./pages/AccountWishlist").then((m) => ({ default: m.default }));
const AdminPage = () =>
  import("./pages/Admin").then((m) => ({ default: m.default }));
const AdminProductsPage = () =>
  import("./pages/AdminProducts").then((m) => ({ default: m.default }));
const AdminOrdersPage = () =>
  import("./pages/AdminOrders").then((m) => ({ default: m.default }));
const AdminCustomersPage = () =>
  import("./pages/AdminCustomers").then((m) => ({ default: m.default }));
const AdminOrderDetailPage = () =>
  import("./pages/AdminOrderDetail").then((m) => ({ default: m.default }));
const LoginPage = () =>
  import("./pages/Login").then((m) => ({ default: m.default }));
const RegisterPage = () =>
  import("./pages/Register").then((m) => ({ default: m.default }));

// Lazy helper: produces a React.lazy component from dynamic import
function lazyPage(importFn: () => Promise<{ default: ComponentType }>) {
  const LazyComp = lazy(importFn);
  return function LazyWrapper() {
    return (
      <Suspense
        fallback={
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          </div>
        }
      >
        <LazyComp />
      </Suspense>
    );
  };
}

// Root route with layout
const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

// Routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: lazyPage(HomePage),
});

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products",
  component: lazyPage(ProductsPage),
});

const productDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/$slug",
  component: lazyPage(ProductDetailPage),
});

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cart",
  component: lazyPage(CartPage),
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout",
  component: lazyPage(CheckoutPage),
});

const orderConfirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/order-confirmation/$orderId",
  component: lazyPage(OrderConfirmationPage),
});

const accountRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account",
  component: lazyPage(AccountPage),
});

const accountOrdersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account/orders",
  component: lazyPage(AccountOrdersPage),
});

const accountOrderDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account/orders/$orderId",
  component: lazyPage(AccountOrderDetailPage),
});

const accountSettingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account/settings",
  component: lazyPage(AccountSettingsPage),
});

const accountWishlistRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account/wishlist",
  component: lazyPage(AccountWishlistPage),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: lazyPage(AdminPage),
});

const adminProductsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/products",
  component: lazyPage(AdminProductsPage),
});

const adminOrdersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/orders",
  component: lazyPage(AdminOrdersPage),
});

const adminCustomersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/customers",
  component: lazyPage(AdminCustomersPage),
});

const adminOrderDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/orders/$orderId",
  component: lazyPage(AdminOrderDetailPage),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: lazyPage(LoginPage),
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: lazyPage(RegisterPage),
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  productsRoute,
  productDetailRoute,
  cartRoute,
  checkoutRoute,
  orderConfirmationRoute,
  accountRoute,
  accountOrdersRoute,
  accountOrderDetailRoute,
  accountSettingsRoute,
  accountWishlistRoute,
  adminRoute,
  adminProductsRoute,
  adminOrdersRoute,
  adminCustomersRoute,
  adminOrderDetailRoute,
  loginRoute,
  registerRoute,
]);
