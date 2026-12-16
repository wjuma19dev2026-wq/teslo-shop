import { RouterProvider } from "react-router";
import router from "./app-router";

import "./TesloShopApp.css";

interface TesloShopAppProps {}

function TesloShopApp({}: TesloShopAppProps) {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default TesloShopApp;
