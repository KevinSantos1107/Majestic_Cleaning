import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { ServiceIcon } from "./ServiceIcon";
import { SmsButton } from "./SmsButton";
import { SocialLinksRow } from "./SocialLinks";

const nav = [
  { to: "/about-us", label: "About Us" },
  { to: "/areas-we-serve", label: "Areas We Serve" },
  { to: "/our-work", label: "Our Work" },
  { to: "/reviews", label: "Reviews" },
  { to: "/faq", label: "FAQ" },
] as const;

const pillLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "relative z-10 rounded-full px-2.5 py-1.5 text-[0.8rem] whitespace-nowrap transition-colors duration-200 xl:px-3.5 xl:text-sm",
    isActive ? "font-semibold text-primary" : "font-medium text-ink/85 hover:text-primary",
  );

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [sliderStyle, setSliderStyle] = useState<{ left: number; width: number } | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const location = useLocation();

  const isServicesActive = location.pathname.startsWith("/services");
  const activeKey = isServicesActive
    ? "/services"
    : location.pathname === "/"
      ? "/"
      : (nav.find((n) => location.pathname.startsWith(n.to))?.to ?? null);
  const targetKey = hoveredPath ?? activeKey;

  const updateSlider = useCallback(() => {
    if (!targetKey || !navRef.current) {
      setSliderStyle(null);
      return;
    }
    const el = itemRefs.current[targetKey];
    if (!el) {
      setSliderStyle(null);
      return;
    }
    const navRect = navRef.current.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    if (elRect.width === 0) {
      setSliderStyle(null);
      return;
    }
    setSliderStyle({
      left: elRect.left - navRect.left - navRef.current.clientLeft,
      width: elRect.width,
    });
  }, [targetKey]);

  useLayoutEffect(() => {
    updateSlider();
  }, [updateSlider, location.pathname]);

  useEffect(() => {
    window.addEventListener("resize", updateSlider);
    let mounted = true;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (mounted) updateSlider();
      });
    }
    return () => {
      mounted = false;
      window.removeEventListener("resize", updateSlider);
    };
  }, [updateSlider]);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    }
    function onClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-all duration-300 backdrop-blur-md",
        scrolled
          ? "border-gold/30 bg-background/95 shadow-[0_10px_30px_-20px_rgba(16,29,53,0.22)]"
          : "border-border/70 bg-[#FCFBF8]/92",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />

        <nav
          ref={navRef}
          aria-label="Main"
          onMouseLeave={() => setHoveredPath(null)}
          className="relative hidden items-center gap-0.5 rounded-full border border-border/80 bg-secondary/75 p-1 lg:flex xl:gap-1"
        >
          {sliderStyle && (
            <span
              aria-hidden="true"
              style={{
                width: `${sliderStyle.width}px`,
                transform: `translate3d(${sliderStyle.left}px, 0, 0)`,
              }}
              className="pointer-events-none absolute top-1 bottom-1 left-0 z-0 rounded-full bg-background shadow-[0_2px_10px_rgba(16,29,53,0.10)] transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            />
          )}

          <NavLink
            to="/"
            end
            ref={(el) => {
              itemRefs.current["/"] = el;
            }}
            onMouseEnter={() => setHoveredPath("/")}
            onFocus={() => setHoveredPath("/")}
            onBlur={() => setHoveredPath(null)}
            className={({ isActive }) =>
              pillLinkClass({ isActive: hoveredPath ? hoveredPath === "/" : isActive })
            }
          >
            Home
          </NavLink>

          <div
            ref={dropdownRef}
            className="relative z-10"
            onMouseEnter={() => {
              setServicesOpen(true);
              setHoveredPath("/services");
            }}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <div
              ref={(el) => {
                itemRefs.current["/services"] = el;
              }}
              className="relative z-10 inline-flex items-center rounded-full"
            >
              <NavLink
                to="/services"
                onFocus={() => setHoveredPath("/services")}
                onBlur={() => setHoveredPath(null)}
                className={cn(
                  "py-1.5 pl-2.5 pr-1 text-[0.8rem] whitespace-nowrap transition-colors duration-200 xl:pl-3.5 xl:text-sm",
                  (hoveredPath ? hoveredPath === "/services" : isServicesActive)
                    ? "font-semibold text-primary"
                    : "font-medium text-ink/85 hover:text-primary",
                )}
              >
                Services
              </NavLink>
              <button
                type="button"
                aria-label="Toggle services menu"
                aria-expanded={servicesOpen}
                aria-controls="desktop-services-menu"
                onClick={() => setServicesOpen((v) => !v)}
                className="inline-flex min-h-8 min-w-7 items-center justify-center rounded-full px-1.5 py-1.5 text-ink/75 transition-colors hover:text-primary"
              >
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform duration-200",
                    servicesOpen && "rotate-180",
                  )}
                  aria-hidden
                />
              </button>
            </div>

            <div
              id="desktop-services-menu"
              className={cn(
                "absolute left-1/2 top-full w-84 -translate-x-1/2 pt-3 transition-all duration-200",
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "pointer-events-none invisible -translate-y-1 opacity-0",
              )}
            >
              <div className="overflow-hidden rounded-2xl border border-border/80 bg-background/98 p-2 shadow-[0_20px_45px_-18px_rgba(16,29,53,0.26)] backdrop-blur-md">
                <ul className="space-y-0.5">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm text-ink transition-colors hover:bg-secondary hover:text-primary"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-gold-deep transition-colors group-hover:bg-background">
                            <ServiceIcon icon={s.icon} className="size-3.5" />
                          </span>
                          <span className="font-medium">{s.name}</span>
                        </span>
                        {s.isNew && (
                          <span className="rounded-full bg-gold/25 px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-wider text-gold-deep">
                            New
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-1.5 border-t border-border/80 pt-1.5">
                  <Link
                    to="/services"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-secondary"
                  >
                    <span>View all {services.length} cleaning services</span>
                    <ArrowRight className="size-3.5 text-gold-deep" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              ref={(el) => {
                itemRefs.current[n.to] = el;
              }}
              onMouseEnter={() => setHoveredPath(n.to)}
              onFocus={() => setHoveredPath(n.to)}
              onBlur={() => setHoveredPath(null)}
              className={({ isActive }) =>
                pillLinkClass({ isActive: hoveredPath ? hoveredPath === n.to : isActive })
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SmsButton
            location="header"
            className="hidden rounded-full px-4 py-2.5 text-xs shadow-xs sm:inline-flex xl:px-5 xl:text-sm"
          />
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border/80 bg-secondary/70 text-primary transition-colors hover:bg-secondary lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border/80 bg-[#FCFBF8] px-4 pb-6 pt-3 lg:hidden"
        >
          <ul className="space-y-1" onClick={() => setMobileOpen(false)}>
            <li>
              <Link
                to="/"
                className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-primary hover:bg-secondary"
              >
                Home
              </Link>
            </li>
            <li className="rounded-2xl border border-border/80 bg-secondary/60 p-3">
              <Link to="/services" className="block px-1 text-sm font-semibold text-primary">
                Services
              </Link>
              <ul className="mt-2 grid gap-1 border-l-2 border-gold/60 pl-3">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/services/${s.slug}`}
                      className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm text-ink hover:bg-background"
                    >
                      <span>{s.name}</span>
                      {s.isNew && (
                        <span className="rounded-full bg-gold/25 px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-wider text-gold-deep">
                          New
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {nav.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-primary hover:bg-secondary"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid gap-2 border-t border-border/80 pt-4">
            <SmsButton location="mobile_menu" className="w-full rounded-full" />
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full border border-primary/25 bg-background px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
            >
              Request Estimate Form
            </Link>
            <div className="pt-2">
              <SocialLinksRow variant="light" showLabels includeGoogle className="justify-center" />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
