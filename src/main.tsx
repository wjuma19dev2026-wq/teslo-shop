import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import TesloShopApp from "./TesloShopApp.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TesloShopApp />
  </StrictMode>,
);
