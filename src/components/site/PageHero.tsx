import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Eyebrow } from "./Section";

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
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      {bgImage && (
        <>
          <img
            src={bgImage}
            alt=""
            width={1200}
            height={800}
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover opacity-30"
          />
          <div
            className="absolute inset-0 bg-linear-to-r from-primary via-primary/90 to-primary/50"
            aria-hidden
          />
        </>
      )}
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 max-w-3xl">
          {eyebrow && <Eyebrow light>{eyebrow}</Eyebrow>}
          <h1 className="mt-4 text-4xl font-semibold text-primary-foreground sm:text-5xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 text-lg leading-relaxed text-primary-foreground/85">{intro}</p>
          )}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
