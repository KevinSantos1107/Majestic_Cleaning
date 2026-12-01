import { Link } from "react-router-dom";
import { SeoHead } from "@/lib/seo";
import { Section } from "@/components/site/Section";
import { SmsButton } from "@/components/site/SmsButton";

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Majestic Cleaning Services"
        description="The page you're looking for doesn't exist or has been moved."
        path="/404"
        noindex
      />
      <Section>
        <div className="mx-auto max-w-md py-12 text-center">
          <p className="font-serif text-6xl font-bold text-primary">404</p>
          <h1 className="mt-4 text-2xl font-semibold text-primary">Page not found</h1>
          <p className="mt-2 text-sm text-ink">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-soft"
            >
              Go Home
            </Link>
            <SmsButton location="not_found" />
          </div>
        </div>
      </Section>
    </>
  );
}
