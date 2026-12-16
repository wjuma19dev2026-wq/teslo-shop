import { Outlet } from "react-router";

interface AuthLayoutProps {}

function AuthLayout({}: AuthLayoutProps) {
  return (
    <>
      <p>AuthLayout works!</p>
      <Outlet />
    </>
  );
}

export default AuthLayout;
