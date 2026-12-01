import type { ReactNode } from "react";
import type { Crumb } from "@/lib/structured-data";
import { Breadcrumbs } from "./Breadcrumbs";
import { ResponsiveImage } from "./ResponsiveImage";

export function PageHero({
  title,
  intro,
  eyebrow,
  crumbs,
  bgImage,
  children,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
  crumbs: Crumb[];
  bgImage?: string;
  children?: ReactNode;
}) {
  if (!bgImage) {
    return (
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(216,191,143,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(27,45,79,0.75),transparent_60%)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-6 max-md:px-5 sm:px-6 sm:pb-16 sm:pt-8">
          <Breadcrumbs items={crumbs} subtleOnMobile />
          <div className="mt-6 max-w-3xl sm:mt-8">
            {eyebrow && (
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy-soft/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold md:px-3.5 md:py-1.5 md:text-xs">
                <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                {eyebrow}
              </div>
            )}
            <h1 className="mt-3.5 text-3xl font-semibold leading-[1.15] text-primary-foreground sm:mt-4 sm:text-5xl">
              {title}
            </h1>
            {intro && (
              <p className="mt-4 text-[0.95rem] leading-relaxed text-primary-foreground/85 sm:mt-5 sm:text-lg">
                {intro}
              </p>
            )}
            {children && (
              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
                {children}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      {/* Mobile (<768px): subtle directional/ambient depth matching Home hero */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_45%_at_82%_40%,rgba(216,191,143,0.16),transparent_65%),radial-gradient(ellipse_85%_48%_at_15%_92%,rgba(27,45,79,0.85),transparent_65%)] md:hidden"
        aria-hidden
      />

      {/* Mobile (<768px): clean natural photo at top with seamless fade into navy */}
      <div className="relative h-48 w-full overflow-hidden sm:h-56 md:hidden">
        <ResponsiveImage
          src={bgImage}
          alt=""
          width={1200}
          height={896}
          fetchPriority="high"
          className="size-full object-cover object-center [mask-image:linear-gradient(180deg,black_0%,black_45%,transparent_98%)]"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(180deg,transparent_0%,rgba(16,29,53,0.18)_28%,rgba(16,29,53,0.54)_62%,rgba(16,29,53,0.88)_86%,rgba(16,29,53,0.96)_100%)] sm:h-36"
          aria-hidden
        />
      </div>

      {/* Tablet & Desktop (>=768px): diagonal right-half photo, natural colors, gold accent line */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[50%] drop-shadow-[-14px_0_26px_rgba(10,18,34,0.45)] md:block"
        aria-hidden
      >
        <div className="size-full [clip-path:polygon(12%_0,100%_0,100%_100%,0%_100%)]">
          <ResponsiveImage
            src={bgImage}
            alt=""
            width={1200}
            height={896}
            fetchPriority="high"
            className="size-full object-cover object-center"
          />
        </div>
        <svg
          className="pointer-events-none absolute inset-0 size-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          <line
            x1="12"
            y1="0"
            x2="0"
            y2="100"
            stroke="#D8BF8F"
            strokeWidth="2"
            strokeOpacity="0.85"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      {/* Left / Bottom solid navy content area */}
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-2 max-md:px-5 max-md:pb-8 max-md:pt-6 sm:px-6 md:py-14 lg:py-16">
        <div className="md:w-[46%] md:pr-2 lg:pr-6">
          <Breadcrumbs items={crumbs} subtleOnMobile />

          <div className="mt-4 max-md:mt-3.5 md:mt-7">
            {eyebrow && (
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy-soft/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold md:px-3.5 md:py-1.5 md:text-xs">
                <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                {eyebrow}
              </div>
            )}

            <h1 className="mt-3.5 text-[1.9rem] font-semibold leading-[1.14] tracking-[-0.015em] text-primary-foreground max-md:mt-3 max-md:text-[1.75rem] max-md:leading-[1.15] md:mt-4 md:text-[2.15rem] lg:text-[2.65rem] xl:text-5xl">
              {title}
            </h1>

            {intro && (
              <p className="mt-3.5 text-[0.95rem] leading-relaxed text-primary-foreground/85 max-md:mt-2.5 max-md:text-[0.9rem] max-md:leading-[1.55] md:mt-4 md:text-base lg:text-[1.0625rem]">
                {intro}
              </p>
            )}

            {children && (
              <div className="mt-6 flex flex-col gap-2.5 max-md:mt-5 md:mt-7 md:flex-row md:flex-wrap md:items-center md:gap-3">
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
