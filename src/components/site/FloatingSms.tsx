import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ClipboardList, MessageSquareText } from "lucide-react";
import { cn } from "@/lib/utils";
import { smsHref, onSmsClick } from "@/lib/sms";
import { SmsButton } from "./SmsButton";

const SCROLL_SHOW_THRESHOLD = 100;

export function FloatingSms() {
  const [showFloating, setShowFloating] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    function updateVisibility() {
      setShowFloating(window.scrollY > SCROLL_SHOW_THRESHOLD);
    }
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, [pathname]);

  return (
    <>
      <a
        href={smsHref()}
        onClick={onSmsClick("floating")}
        aria-label="Text Us — Free Estimate"
        title="Text Us — Free Estimate"
        aria-hidden={!showFloating}
        tabIndex={showFloating ? 0 : -1}
        className={cn(
          "fixed bottom-6 right-6 z-40 hidden size-14 items-center justify-center rounded-full bg-gold text-primary shadow-soft ring-4 ring-background transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 motion-reduce:transition-none md:flex",
          showFloating
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-90 opacity-0",
        )}
      >
        <MessageSquareText className="size-6" aria-hidden />
      </a>

      <div
        aria-hidden={!showFloating}
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] md:hidden"
      >
        <div
          className={cn(
            "mx-auto flex max-w-md items-center gap-2 rounded-full border border-gold/30 bg-primary/92 p-1.5 shadow-[0_18px_40px_-10px_rgba(10,18,34,0.65),0_0_0_1px_rgba(216,191,143,0.12)] backdrop-blur-lg transition-[transform,opacity] duration-[350ms] ease-out motion-reduce:transition-none",
            showFloating
              ? "pointer-events-auto scale-100 opacity-100"
              : "pointer-events-none scale-[0.98] opacity-0",
          )}
        >
          <SmsButton
            location="mobile_bar"
            className="min-h-11 min-w-0 flex-1 rounded-full px-3 py-2 text-[0.72rem] whitespace-nowrap shadow-[0_4px_14px_-4px_rgba(216,191,143,0.4)] min-[380px]:px-4 min-[380px]:text-xs sm:text-sm"
            tabIndex={showFloating ? 0 : -1}
          />
          <Link
            to="/contact"
            tabIndex={showFloating ? 0 : -1}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-primary-foreground/25 bg-navy-soft/75 px-3 py-2 text-[0.72rem] font-semibold whitespace-nowrap text-primary-foreground transition-colors hover:border-gold/50 hover:bg-navy-soft min-[380px]:px-4 min-[380px]:text-xs sm:text-sm"
          >
            <ClipboardList className="size-4" aria-hidden />
            Estimate
          </Link>
        </div>
      </div>
    </>
  );
}
