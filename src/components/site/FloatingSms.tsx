import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ClipboardList, MessageSquareText } from "lucide-react";
import { cn } from "@/lib/utils";
import { smsHref, onSmsClick } from "@/lib/sms";
import { SmsButton } from "./SmsButton";

const SCROLL_SHOW_THRESHOLD = 100;

export function FloatingSms() {
  const [showMobileBar, setShowMobileBar] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    function updateVisibility() {
      setShowMobileBar(window.scrollY > SCROLL_SHOW_THRESHOLD);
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
        className="fixed bottom-6 right-6 z-40 hidden size-14 items-center justify-center rounded-full bg-gold text-primary shadow-soft ring-4 ring-background transition duration-300 hover:scale-105 lg:flex"
      >
        <MessageSquareText className="size-6" aria-hidden />
      </a>

      <div
        aria-hidden={!showMobileBar}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-primary-foreground/15 bg-primary/95 p-2.5 backdrop-blur-md transition-all duration-300 ease-out lg:hidden",
          showMobileBar
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0",
        )}
      >
        <div className="mx-auto flex max-w-md items-center gap-2">
          <SmsButton
            location="mobile_bar"
            className="flex-1 px-3 py-2.5 text-xs sm:text-sm"
            tabIndex={showMobileBar ? 0 : -1}
          />
          <Link
            to="/contact"
            tabIndex={showMobileBar ? 0 : -1}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-primary-foreground/35 px-3.5 py-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10 sm:text-sm"
          >
            <ClipboardList className="size-4" aria-hidden />
            Estimate
          </Link>
        </div>
      </div>
    </>
  );
}
