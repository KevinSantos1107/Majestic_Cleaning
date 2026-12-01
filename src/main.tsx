import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { initAnalytics } from "@/lib/analytics";
import { App } from "./App";
import "./styles.css";

initAnalytics();

const container = document.getElementById("root")!;
const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

if (container.hasChildNodes() && !container.innerHTML.includes("<!--ssr-outlet-->")) {
  hydrateRoot(container, tree);
} else {
  createRoot(container).render(tree);
}
