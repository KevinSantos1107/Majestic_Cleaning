import { company } from "@/data/company";

export type SeoConfig = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  schemas?: object[];
};

export const SSR_SCHEMAS_KEY = "__MAJESTIC_SSR_HEAD__";

export function getCanonicalUrl(path: string): string {
  const clean = path === "/" ? "/" : path.replace(/\/+$/, "");
  return company.siteUrl ? `${company.siteUrl}${clean}` : clean;
}

export function consumeSsrHead(): SeoConfig | null {
  const g = globalThis as Record<string, unknown>;
  const data = g[SSR_SCHEMAS_KEY] as SeoConfig | undefined;
  delete g[SSR_SCHEMAS_KEY];
  return data ?? null;
}
