import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { services } from "@/data/services";
import { consumeSsrHead, getSiteUrl, type SeoConfig } from "@/lib/seo-utils";
import { App } from "./App";

export { getSiteUrl, services };

export function render(url: string): { html: string; head: SeoConfig | null } {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  const head = consumeSsrHead();
  return { html, head };
}
