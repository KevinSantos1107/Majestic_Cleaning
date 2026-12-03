import { Star } from "lucide-react";
import { reviews } from "@/data/reviews";
import { socialLinks } from "@/data/social-links";
import { track } from "@/lib/analytics";
import { useTactileTap } from "@/lib/use-tactile-tap";
import { cn } from "@/lib/utils";
import { SmsButton } from "./SmsButton";

export function ReviewsList() {
  const { triggerTap, isTapped } = useTactileTap();
  if (reviews.length === 0) {
    return (
      <div className="border-l-2 border-gold pl-5 py-1 sm:pl-7">
        <p className="font-serif text-xl font-medium text-primary sm:text-2xl">
          Verified Customer Reviews Coming Soon
        </p>
        <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-ink">
          We only publish authentic, verifiable feedback from real Majestic Cleaning Services
          customers across Greater Atlanta — never fabricated testimonials.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {socialLinks.googleBusinessUrl && (
            <a
              href={socialLinks.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("social_click", { network: "google" })}
              className="rounded-full border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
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
    <div className="@container">
      <ul className="grid gap-5 @lg:grid-cols-2 @2xl:grid-cols-3">
        {reviews.map((r, idx) => {
          const tapped = isTapped(`review-${idx}`);
          return (
            <li
              key={r.name + r.text.slice(0, 10)}
              onClick={() => triggerTap(`review-${idx}`)}
              className={cn(
                "flex touch-manipulation flex-col justify-between rounded-xl border bg-card p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-soft active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
                tapped ? "-translate-y-0.5 border-gold shadow-soft" : "border-border shadow-xs",
              )}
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
          );
        })}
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
