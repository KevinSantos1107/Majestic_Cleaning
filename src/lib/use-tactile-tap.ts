import { useEffect, useRef, useState } from "react";

/**
 * Provides a brief visual highlight state on tap/click so static cards
 * deliver the same tactile animation on mobile and tablet touchscreens
 * that desktop users experience on hover, without misleading button semantics.
 */
export function useTactileTap(durationMs = 900) {
  const [tappedKey, setTappedKey] = useState<string | number | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function triggerTap(key: string | number) {
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setTappedKey(key);
    timerRef.current = window.setTimeout(() => {
      setTappedKey(null);
      timerRef.current = null;
    }, durationMs);
  }

  return {
    tappedKey,
    triggerTap,
    isTapped: (key: string | number) => tappedKey === key,
  };
}
