import { Quote, Star } from "lucide-react";
import { reviews } from "@/data/reviews";
import { socialLinks } from "@/data/social-links";
import { track } from "@/lib/analytics";
import { SmsButton } from "./SmsButton";

export function ReviewsList() {
  if (reviews.length === 0) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-soft sm:p-9">
        <span
          className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-gold via-gold/60 to-transparent"
          aria-hidden
        />
        <div className="flex items-center justify-between gap-4">
          <div className="flex gap-1 text-gold-deep" aria-hidden>
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="size-4 fill-gold text-gold-deep" />
            ))}
          </div>
          <Quote className="size-6 text-gold/70" aria-hidden />
        </div>
        <p className="mt-5 font-serif text-2xl font-semibold text-primary">
          Verified Customer Reviews Coming Soon
        </p>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink">
          We only publish authentic, verifiable feedback from real Majestic Cleaning Services
          customers across Greater Atlanta — never fabricated testimonials.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {socialLinks.googleBusinessUrl && (
            <a
              href={socialLinks.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("social_click", { network: "google" })}
              className="rounded-md border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
            >
              View Our Google Reviews
            </a>
          )}
          <SmsButton location="reviews" variant="navy" />
        </div>
      </div>
    );
  }
  return (
    <div>
      <ul className="grid gap-5 md:grid-cols-3">
        {reviews.map((r) => (
          <li
            key={r.name + r.text.slice(0, 10)}
            className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-xs transition hover:border-gold/70 hover:shadow-soft"
          >
            <div>
              <div
                className="flex gap-0.5 text-gold-deep"
                aria-label={`${r.rating} out of 5 stars`}
              >
                {Array.from({ length: r.rating }, (_, i) => (
                  <Star key={i} className="size-4 fill-gold text-gold-deep" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-4 leading-relaxed text-ink">
                &ldquo;{r.text}&rdquo;
              </blockquote>
            </div>
            <p className="mt-5 border-t border-border pt-4 text-sm font-semibold text-primary">
              {r.name}
              <span className="font-normal text-muted-foreground">
                {" "}
                · {r.source}
                {r.date ? ` · ${r.date}` : ""}
              </span>
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        {socialLinks.googleBusinessUrl && (
          <a
            href={socialLinks.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("social_click", { network: "google" })}
            className="rounded-md border border-primary px-5 py-3 text-sm font-semibold text-primary hover:bg-secondary"
          >
            View Our Google Reviews
          </a>
        )}
        <SmsButton location="reviews" variant="navy" />
      </div>
    </div>
  );
}
