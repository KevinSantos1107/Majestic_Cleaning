import { cn } from "@/lib/utils";

/** Minimalist three-point crown emblem echoing the Majestic Cleaning Services brand mark. */
export function CrownMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-5 shrink-0", className)}
      aria-hidden="true"
    >
      <path
        d="M3.5 15.5L2 6.5L8.75 10.75L14 3.5L19.25 10.75L26 6.5L24.5 15.5H3.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M4.5 18H23.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="14" cy="2.25" r="1" fill="currentColor" />
      <circle cx="2" cy="5.25" r="0.9" fill="currentColor" />
      <circle cx="26" cy="5.25" r="0.9" fill="currentColor" />
    </svg>
  );
}
