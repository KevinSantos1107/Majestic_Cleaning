import { Link } from "react-router-dom";
import { CrownMotif } from "./CrownMotif";
import { Reveal } from "./Reveal";
import { SmsButton } from "./SmsButton";

export function CtaBanner({
  title = "Six Years in Atlanta. Ready in One Text.",
  text = "Text us a quick note or photo of your space — we'll reply directly with a clear, free estimate for your Atlanta home or business.",
  ctaLabel = "Request a Free Estimate",
  ctaTo = "/contact",
}: {
  title?: string;
  text?: string;
  ctaLabel?: string;
  ctaTo?: string;
}) {
  return (
    <section className="border-t border-gold/25 bg-primary">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <Reveal variant="fade-up">
          <div className="majestic-animated-gradient relative overflow-hidden rounded-2xl border border-primary-foreground/18 px-6 py-12 text-center shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] sm:px-12 sm:py-16">
            {/* Subtle frosted editorial accent tiles */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-6 top-6 hidden size-12 items-center justify-center rounded-xl border border-gold/20 bg-white/6 text-gold/75 backdrop-blur-md md:flex"
            >
              <CrownMotif className="size-5" />
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-6 right-6 hidden size-12 items-center justify-center rounded-xl border border-primary-foreground/14 bg-white/6 backdrop-blur-md md:flex"
            >
              <div className="grid grid-cols-2 gap-1.5">
                <span className="size-1.5 rounded-full bg-gold/75" />
                <span className="size-1.5 rounded-full bg-gold/75" />
                <span className="size-1.5 rounded-full bg-gold/75" />
                <span className="size-1.5 rounded-full bg-gold/75" />
              </div>
            </div>

            <div className="mx-auto flex items-center justify-center gap-3 text-gold" aria-hidden>
              <span className="h-px w-10 bg-gold/45" />
              <CrownMotif className="size-5" />
              <span className="h-px w-10 bg-gold/45" />
            </div>
            <h2 className="mt-6 text-3xl font-semibold text-primary-foreground sm:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">{text}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <SmsButton
                location="final_cta"
                className="transition-transform duration-200 hover:-translate-y-0.5"
              />
              <Link
                to={ctaTo}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-primary-foreground/35 px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/70 hover:bg-primary-foreground/5"
              >
                {ctaLabel}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
