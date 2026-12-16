import { createBrowserRouter, Navigate } from "react-router";
import ShopLayout from "./shop/layouts/ShopLayout";
import HomePage from "./shop/pages/home/HomePage";
import ProductPage from "./shop/pages/product/ProductPage";
import AdminLayout from "./admin/layouts/AdminLayout";
// import DashboardPage from "./admin/pages/dashboard/DashboardPage";
import AdminProductsPage from "./admin/pages/products/AdminProductsPage";
import AdminProductPage from "./admin/pages/product/AdminProductPage";
import AuthLayout from "./auth/layouts/AuthLayout";
import LoginPage from "./auth/pages/login/LoginPage";
import RegisterPage from "./auth/pages/register/RegisterPage";
import { lazy } from "react";

const DashboardPage = lazy(
  () => import("./admin/pages/dashboard/DashboardPage"),
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <ShopLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "product",
        element: <ProductPage />,
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "products",
        element: <AdminProductsPage />,
      },
      {
        path: "products/:id",
        element: <AdminProductPage />,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="login" />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
    ],
  },
]);

export default router;
