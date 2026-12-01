import { company } from "@/data/company";
import { SeoHead } from "@/lib/seo";
import { breadcrumbLd } from "@/components/site/Breadcrumbs";
import { Credibility } from "@/components/site/Credibility";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, Section } from "@/components/site/Section";
import { SmsButton } from "@/components/site/SmsButton";

export function AboutPage() {
  const crumbs = [{ label: "About Us" }];
  return (
    <>
      <SeoHead
        title="About Us | Majestic Cleaning Services Atlanta"
        description="Six years of reliable, detail-oriented cleaning in Greater Atlanta — now with professional carpet and upholstery cleaning."
        path="/about-us"
        schemas={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: company.name,
            slogan: company.slogan,
          },
          breadcrumbLd(crumbs, "/about-us"),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow={company.slogan}
        title="About Majestic Cleaning Services"
        intro={`${company.expansionTitle} ${company.expansionText}`}
      />
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <Reveal variant="slide-left" className="lg:col-span-8">
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              A Legacy of Care, A Commitment to Excellence
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink">
              <p>
                For six years, Majestic Cleaning Services has been dedicated to providing reliable,
                detail-oriented residential cleaning services throughout the Greater Atlanta area.
              </p>
              <p>
                Building on our experience and commitment to quality, we have expanded our services
                to include professional carpet and upholstery cleaning, offering more comprehensive
                cleaning solutions for our valued customers.
              </p>
              <p>
                Our mission remains the same: to deliver exceptional care, professionalism, and
                results you can trust.
              </p>
            </div>
          </Reveal>

          <Reveal variant="slide-right" className="lg:col-span-4">
            <aside className="rounded-2xl border border-gold/40 bg-secondary p-6 shadow-xs sm:p-8">
              <p className="font-serif text-5xl font-semibold text-primary">6</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">
                Years in Greater Atlanta
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink">
                Now offering professional carpet and upholstery cleaning alongside our residential
                and commercial services.
              </p>
              <SmsButton location="about_card" className="mt-6 w-full" />
            </aside>
          </Reveal>
        </div>
      </Section>
      <Section tone="off">
        <Credibility />
        <Reveal variant="fade-up" className="mt-10 text-center">
          <SmsButton location="about" variant="navy" />
        </Reveal>
      </Section>
      <CtaBanner />
    </>
  );
}
