import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { getCanonicalUrl } from "@/lib/seo";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; to?: string };

export function Breadcrumbs({
  items,
  subtleOnMobile,
}: {
  items: Crumb[];
  subtleOnMobile?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5 text-xs text-primary-foreground/75",
          subtleOnMobile &&
            "max-md:gap-1 max-md:text-[0.6875rem] max-md:text-primary-foreground/70",
        )}
      >
        <li>
          <Link to="/" className="hover:text-gold">
            Home
          </Link>
        </li>
        {items.map((c) => (
          <li key={c.label} className="flex items-center gap-1.5 max-md:gap-1">
            <ChevronRight className="size-3 max-md:size-2.5" aria-hidden />
            {c.to ? (
              <Link to={c.to} className="hover:text-gold">
                {c.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className={cn(
                  "text-primary-foreground",
                  subtleOnMobile && "max-md:text-primary-foreground/85",
                )}
              >
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function breadcrumbLd(items: Crumb[], path: string) {
  const all = [{ label: "Home", to: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: getCanonicalUrl(c.to ?? path),
    })),
  };
}
