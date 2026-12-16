import { Outlet } from "react-router";

interface AdminLayoutProps {}

function AdminLayout({}: AdminLayoutProps) {
  return (
    <>
      <p>AdminLayout Works!</p>
      <Outlet />
    </>
  );
}

export default AdminLayout;
