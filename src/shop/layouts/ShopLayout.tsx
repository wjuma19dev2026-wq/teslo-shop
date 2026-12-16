import { Outlet } from "react-router";
import CustomHeader from "../components/CustomHeader";
import CustomJumbotron from "../components/CustomJumbotron";
import CustomFooter from "../components/CustomFooter";

interface ShopLayoutProps {}

function ShopLayout({}: ShopLayoutProps) {
  return (
    <>
      <div className="min-h-screen bg-background">
        <CustomHeader />
        <CustomJumbotron title="teslo style" />
        <Outlet />
        <CustomFooter />
      </div>
    </>
  );
}

export default ShopLayout;
