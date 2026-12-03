import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Cookie, SlidersHorizontal, X } from "lucide-react";
import { CONSENT_EVENTS, getConsent, saveConsent } from "@/lib/consent";

const SCROLL_REVEAL_THRESHOLD = 120;

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const { pathname } = useLocation();
  const initialPathRef = useRef(pathname);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const existing = getConsent();
    if (existing) {
      setAnalytics(existing.analytics);
      setMarketing(existing.marketing);
    }

    const revealIfUnconsented = () => {
      if (!getConsent()) {
        setVisible(true);
      }
    };

    const onScroll = () => {
      if (window.scrollY > SCROLL_REVEAL_THRESHOLD) {
        revealIfUnconsented();
      }
    };

    const onOpen = () => {
      const current = getConsent();
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setCustomizing(true);
      setVisible(true);
    };

    if (!existing && window.scrollY > SCROLL_REVEAL_THRESHOLD) {
      setVisible(true);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener(CONSENT_EVENTS.OPEN, onOpen);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(CONSENT_EVENTS.OPEN, onOpen);
    };
  }, []);

  useEffect(() => {
    if (pathname !== initialPathRef.current && !getConsent()) {
      setVisible(true);
    }
  }, [pathname]);

  useEffect(() => {
    if (!visible || !customizing) return;

    const dialogEl = dialogRef.current;
    if (!dialogEl) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const siblings = Array.from(dialogEl.parentElement?.children ?? []).filter(
      (el): el is HTMLElement => el !== dialogEl && el instanceof HTMLElement,
    );
    const previouslyInert = siblings.map((el) => el.hasAttribute("inert"));
    siblings.forEach((el) => el.setAttribute("inert", ""));

    dialogEl.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setCustomizing(false);
        if (getConsent()) setVisible(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      siblings.forEach((el, idx) => {
        if (!previouslyInert[idx]) el.removeAttribute("inert");
      });
      previousFocusRef.current?.focus();
    };
  }, [visible, customizing]);

  if (!visible) return null;

  function acceptAll() {
    saveConsent({ analytics: true, marketing: true });
    setVisible(false);
    setCustomizing(false);
  }

  function essentialOnly() {
    saveConsent({ analytics: false, marketing: false });
    setVisible(false);
    setCustomizing(false);
  }

  function savePreferences() {
    saveConsent({ analytics, marketing });
    setVisible(false);
    setCustomizing(false);
  }

  return (
    <div
      ref={dialogRef}
      tabIndex={customizing ? -1 : undefined}
      role="dialog"
      aria-modal={customizing ? "true" : "false"}
      aria-labelledby="cookie-banner-title"
      className="animate-page-enter fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 outline-none sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[22.5rem] md:w-[24rem]"
    >
      <div className="rounded-xl border border-border/90 bg-background/96 p-3.5 shadow-[0_14px_34px_-14px_rgba(16,29,53,0.28)] backdrop-blur-md sm:p-4">
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-gold-deep">
              <Cookie className="size-3.5" aria-hidden />
            </span>
            <div className="min-w-0">
              <h2
                id="cookie-banner-title"
                className="font-sans text-xs font-semibold text-primary sm:text-[0.8125rem]"
              >
                Cookies &amp; Privacy
              </h2>
              <p className="mt-0.5 text-[0.72rem] leading-snug text-ink sm:text-xs">
                We use essential cookies and optional analytics with your consent.{" "}
                <Link
                  to="/privacy-policy"
                  className="font-medium text-primary underline underline-offset-2 hover:text-gold-deep"
                >
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>
          {getConsent() && (
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                setCustomizing(false);
              }}
              aria-label="Close cookie preferences"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-primary"
            >
              <X className="size-4" aria-hidden />
            </button>
          )}
        </div>

        {customizing && (
          <div className="mt-3 space-y-2 rounded-lg border border-border bg-secondary/80 p-2.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-primary">Essential</span>
              <span className="rounded bg-primary/10 px-2 py-0.5 text-[0.65rem] font-semibold text-primary">
                Always on
              </span>
            </div>

            <label className="flex cursor-pointer items-center justify-between gap-2 border-t border-border/80 pt-2">
              <span className="text-ink">Analytics (GA4 / GTM)</span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="size-3.5 accent-primary"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-2 border-t border-border/80 pt-2">
              <span className="text-ink">Marketing (Meta Pixel)</span>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="size-3.5 accent-primary"
              />
            </label>
          </div>
        )}

        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={acceptAll}
            className="min-h-11 flex-1 rounded-full bg-gold px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-gold/90"
          >
            Accept All
          </button>
          <button
            type="button"
            onClick={essentialOnly}
            className="min-h-11 flex-1 rounded-full border border-border px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-secondary"
          >
            Essential
          </button>
          {!customizing ? (
            <button
              type="button"
              onClick={() => setCustomizing(true)}
              aria-label="Manage cookie preferences"
              title="Manage preferences"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border px-2.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-secondary hover:text-primary"
            >
              <SlidersHorizontal className="size-4" aria-hidden />
            </button>
          ) : (
            <button
              type="button"
              onClick={savePreferences}
              className="min-h-11 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-navy-soft"
            >
              Save
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
