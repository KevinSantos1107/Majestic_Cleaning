import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, MessageSquarePlus, Star } from "lucide-react";
import { reviews, reviewSummary } from "@/data/reviews";
import { socialLinks } from "@/data/social-links";
import { track } from "@/lib/analytics";
import { useTactileTap } from "@/lib/use-tactile-tap";
import { cn } from "@/lib/utils";
import { SmsButton } from "./SmsButton";
import { GoogleColorMark } from "./SocialLinks";

const MOBILE_LONG_REVIEW_THRESHOLD = 140;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "M";
  if (parts.length === 1) return parts[0]!.slice(0, 1).toUpperCase();
  return `${parts[0]!.slice(0, 1)}${parts[parts.length - 1]!.slice(0, 1)}`.toUpperCase();
}

export function ReviewsList({ showSmsCta = true }: { showSmsCta?: boolean }) {
  const { triggerTap, isTapped } = useTactileTap();
  const trackRef = useRef<HTMLUListElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [expandedReviews, setExpandedReviews] = useState<Record<string, boolean>>({});

  const toggleExpanded = (name: string) => {
    setExpandedReviews((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleTrackScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (cards.length === 0) return;

    const viewportCenter = el.scrollLeft + el.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - viewportCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    setActiveSlide(closestIdx);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleTrackScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleTrackScroll);
  }, [handleTrackScroll]);

  const scrollToSlide = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const bounded = Math.max(0, Math.min(reviews.length - 1, index));
    const card = el.children[bounded] as HTMLElement | undefined;
    if (!card) return;
    setActiveSlide(bounded);
    const targetLeft = Math.max(0, card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2);
    if (typeof el.scrollTo === "function") {
      el.scrollTo({ left: targetLeft, behavior: "smooth" });
    } else {
      el.scrollLeft = targetLeft;
    }
  };

  if (reviews.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
        <p className="font-serif text-xl font-medium text-primary sm:text-2xl">
          Verified Google Reviews
        </p>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink">
          Read feedback from Greater Atlanta customers or share your experience with our team.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {socialLinks.googleBusinessUrl && (
            <a
              href={socialLinks.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("social_click", { network: "Google Reviews" })}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-gold hover:bg-secondary"
            >
              <span>View Google Reviews</span>
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          )}
          {socialLinks.googleReviewUrl && (
            <a
              href={socialLinks.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("social_click", { network: "Google Review Form" })}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-gold/90"
            >
              <span>Leave a Google Review</span>
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          )}
          {showSmsCta && <SmsButton location="reviews" variant="navy" />}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Google Rating Summary Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border/90 bg-card p-4 shadow-xs sm:flex-row sm:items-center sm:gap-5 sm:p-6">
        <div className="flex items-center gap-3.5 sm:gap-4">
          {socialLinks.googleBusinessUrl ? (
            <a
              href={socialLinks.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Majestic Cleaning Services reviews on Google"
              title="View on Google"
              onClick={() => track("social_click", { network: "Google Reviews" })}
              className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-secondary/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-background hover:shadow-xs sm:size-12"
            >
              <GoogleColorMark className="size-6" />
            </a>
          ) : (
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-secondary/70 sm:size-12">
              <GoogleColorMark className="size-6" />
            </div>
          )}

          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="font-serif text-2xl font-semibold tabular-nums text-primary sm:text-3xl">
                {reviewSummary.averageRating.toFixed(1)}
              </span>
              <div
                className="flex items-center gap-0.5 text-gold-deep"
                aria-label={`${reviewSummary.averageRating} out of 5 stars on Google`}
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="size-4 fill-gold text-gold-deep" aria-hidden />
                ))}
              </div>
            </div>
            <p className="mt-0.5 text-xs font-medium text-muted-foreground sm:text-sm">
              Based on {reviewSummary.totalCount} verified {reviewSummary.source} reviews
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
          {socialLinks.googleReviewUrl && (
            <a
              href={socialLinks.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("social_click", { network: "Google Review Form" })}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-primary shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold/90"
            >
              <MessageSquarePlus className="size-4 shrink-0" aria-hidden />
              <span>Leave a Google Review</span>
            </a>
          )}
          {socialLinks.googleBusinessUrl && (
            <a
              href={socialLinks.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("social_click", { network: "Google Reviews" })}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-primary/25 bg-background px-5 py-2.5 text-sm font-semibold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-secondary/60"
            >
              <span>Read All on Google</span>
              <ArrowUpRight className="size-4 shrink-0 text-gold-deep" aria-hidden />
            </a>
          )}
        </div>
      </div>

      {/* Mobile horizontal carousel (< 640px) -> Tablet 2+1 grid (sm/md) -> Desktop 3-col grid (lg+) */}
      <div className="-mx-4 sm:mx-0">
        <ul
          ref={trackRef}
          aria-label="Customer reviews"
          className="flex snap-x snap-mandatory items-start gap-3 overflow-x-auto px-4 pt-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:items-stretch sm:gap-5 sm:overflow-visible sm:px-0 sm:py-0 lg:grid-cols-3"
        >
          {reviews.map((r, idx) => {
            const tapped = isTapped(`review-${idx}`);
            const isLongOnMobile = r.text.length > MOBILE_LONG_REVIEW_THRESHOLD;
            const isExpanded = Boolean(expandedReviews[r.name]);
            const badgeContent = (
              <>
                <GoogleColorMark className="size-3.5" />
                <span>{r.source}</span>
              </>
            );

            return (
              <li
                key={r.name}
                onClick={() => triggerTap(`review-${idx}`)}
                className={cn(
                  "flex w-[80vw] max-w-[305px] shrink-0 snap-center touch-manipulation flex-col justify-between rounded-2xl border bg-card p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-soft active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:w-auto sm:max-w-none sm:shrink sm:p-6",
                  r.featured && "sm:order-last sm:col-span-2 lg:order-none lg:col-span-1",
                  tapped
                    ? "-translate-y-0.5 border-gold shadow-soft"
                    : "border-border/90 shadow-xs",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2.5">
                    <div
                      className="flex gap-0.5 text-gold-deep"
                      aria-label={`${r.rating} out of 5 stars`}
                    >
                      {Array.from({ length: r.rating }, (_, i) => (
                        <Star
                          key={i}
                          className="size-3.5 fill-gold text-gold-deep sm:size-4"
                          aria-hidden
                        />
                      ))}
                    </div>

                    {socialLinks.googleBusinessUrl && r.source === "Google" ? (
                      <a
                        href={socialLinks.googleBusinessUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${r.name}'s review on Google`}
                        title="View on Google"
                        onClick={(e) => {
                          e.stopPropagation();
                          track("social_click", { network: "Google Reviews" });
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-secondary/65 px-2.5 py-0.5 text-[0.68rem] font-semibold text-primary transition-colors hover:border-gold hover:bg-background sm:py-1 sm:text-[0.7rem]"
                      >
                        {badgeContent}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-secondary/65 px-2.5 py-0.5 text-[0.68rem] font-semibold text-primary sm:py-1 sm:text-[0.7rem]">
                        {badgeContent}
                      </span>
                    )}
                  </div>

                  <blockquote
                    className={cn(
                      "mt-2.5 text-[0.84rem] leading-relaxed text-ink sm:mt-4 sm:text-[0.9375rem]",
                      isLongOnMobile && !isExpanded && "line-clamp-3 sm:line-clamp-none",
                    )}
                  >
                    &ldquo;{r.text}&rdquo;
                  </blockquote>

                  {isLongOnMobile && (
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpanded(r.name);
                      }}
                      className="mt-1.5 inline-flex items-center text-xs font-semibold text-gold-deep underline decoration-gold/70 underline-offset-4 transition-colors hover:text-primary sm:hidden"
                    >
                      {isExpanded ? "Show less" : "Read more"}
                    </button>
                  )}
                </div>

                <div className="mt-3.5 flex items-center gap-2.5 border-t border-border/80 pt-3 sm:mt-5 sm:gap-3 sm:pt-4">
                  <span
                    aria-hidden
                    className="flex size-8 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-secondary font-serif text-xs font-semibold text-primary sm:size-9"
                  >
                    {getInitials(r.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[0.8125rem] font-semibold text-primary sm:text-sm">
                      {r.name}
                    </p>
                    <p className="text-[0.7rem] text-muted-foreground sm:text-xs">
                      Verified {r.source} Review{r.date ? ` · ${r.date}` : ""}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile carousel controls */}
      {reviews.length > 1 && (
        <div className="flex items-center justify-between gap-3 sm:hidden">
          <div className="flex items-center gap-1.5" role="group" aria-label="Review slides">
            {reviews.map((r, idx) => (
              <button
                key={r.name}
                type="button"
                aria-label={`Show review ${idx + 1} of ${reviews.length}: ${r.name}`}
                aria-current={activeSlide === idx ? "true" : undefined}
                onClick={() => scrollToSlide(idx)}
                className={cn(
                  "h-2 rounded-full transition-all duration-200",
                  activeSlide === idx ? "w-6 bg-primary" : "w-2 bg-primary/25 hover:bg-primary/45",
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Previous review"
              className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-primary shadow-2xs transition-colors hover:border-gold disabled:opacity-40"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide === reviews.length - 1}
              aria-label="Next review"
              className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-primary shadow-2xs transition-colors hover:border-gold disabled:opacity-40"
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      )}

      {showSmsCta && (
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <SmsButton location="reviews" variant="navy" />
        </div>
      )}
    </div>
  );
}
