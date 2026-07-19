import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./custom.css";
import RoutesConfig from "./Config/routes-config";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RoutesConfig />
  </StrictMode>,
);
