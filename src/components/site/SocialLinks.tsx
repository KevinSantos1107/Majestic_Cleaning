import { socialLinks } from "@/data/social-links";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("size-4 shrink-0", className)}
      aria-hidden="true"
    >
      <path d="M13.5 21v-7.5h2.52l.38-2.95H13.5V8.67c0-.85.24-1.43 1.46-1.43h1.56V4.6a21 21 0 0 0-2.27-.12c-2.25 0-3.79 1.37-3.79 3.89v2.18H7.9v2.95h2.56V21h3.04Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-4 shrink-0", className)}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.25" cy="6.75" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("size-4 shrink-0", className)}
      aria-hidden="true"
    >
      <path d="M21.35 11.1h-9.17v3.73h5.27c-.23 1.22-.92 2.26-1.96 2.95v2.45h3.17c1.85-1.71 2.92-4.23 2.92-7.21 0-.65-.06-1.29-.23-1.92Z" />
      <path d="M12.18 22c2.65 0 4.88-.88 6.5-2.38l-3.17-2.45c-.88.59-2.01.94-3.33.94-2.56 0-4.73-1.73-5.51-4.05H3.4v2.54A9.82 9.82 0 0 0 12.18 22Z" />
      <path d="M6.67 14.06a5.9 5.9 0 0 1 0-3.75V7.77H3.4a9.82 9.82 0 0 0 0 8.83l3.27-2.54Z" />
      <path d="M12.18 6.26c1.44 0 2.74.5 3.76 1.47l2.82-2.82C17.05 3.32 14.83 2.37 12.18 2.37A9.82 9.82 0 0 0 3.4 7.77l3.27 2.54c.78-2.32 2.95-4.05 5.51-4.05Z" />
    </svg>
  );
}

export function GoogleColorMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5 shrink-0", className)} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.35 11.1h-9.17v3.73h5.27c-.23 1.22-.92 2.26-1.96 2.95v2.45h3.17c1.85-1.71 2.92-4.23 2.92-7.21 0-.65-.06-1.29-.23-1.92Z"
      />
      <path
        fill="#34A853"
        d="M12.18 22c2.65 0 4.88-.88 6.5-2.38l-3.17-2.45c-.88.59-2.01.94-3.33.94-2.56 0-4.73-1.73-5.51-4.05H3.4v2.54A9.82 9.82 0 0 0 12.18 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.67 14.06a5.9 5.9 0 0 1 0-3.75V7.77H3.4a9.82 9.82 0 0 0 0 8.83l3.27-2.54Z"
      />
      <path
        fill="#EA4335"
        d="M12.18 6.26c1.44 0 2.74.5 3.76 1.47l2.82-2.82C17.05 3.32 14.83 2.37 12.18 2.37A9.82 9.82 0 0 0 3.4 7.77l3.27 2.54c.78-2.32 2.95-4.05 5.51-4.05Z"
      />
    </svg>
  );
}

type NetworkItem = {
  id: string;
  label: string;
  ariaLabel: string;
  href: string;
  network: string;
  Icon: typeof InstagramIcon;
};

function getSocialItems(includeGoogle: boolean): NetworkItem[] {
  const items: NetworkItem[] = [];
  if (socialLinks.instagramUrl) {
    items.push({
      id: "instagram",
      label: "Instagram",
      ariaLabel: "Follow Majestic Cleaning Services on Instagram",
      href: socialLinks.instagramUrl,
      network: "Instagram",
      Icon: InstagramIcon,
    });
  }
  if (socialLinks.facebookUrl) {
    items.push({
      id: "facebook",
      label: "Facebook",
      ariaLabel: "Follow Majestic Cleaning Services on Facebook",
      href: socialLinks.facebookUrl,
      network: "Facebook",
      Icon: FacebookIcon,
    });
  }
  if (includeGoogle && socialLinks.googleBusinessUrl) {
    items.push({
      id: "google",
      label: "Google Reviews",
      ariaLabel: "View Majestic Cleaning Services on Google Reviews",
      href: socialLinks.googleBusinessUrl,
      network: "Google Reviews",
      Icon: GoogleIcon,
    });
  }
  return items;
}

export function SocialLinksRow({
  variant = "light",
  showLabels = true,
  includeGoogle = true,
  className,
}: {
  variant?: "light" | "navy";
  showLabels?: boolean;
  includeGoogle?: boolean;
  className?: string;
}) {
  const items = getSocialItems(includeGoogle);
  if (items.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {items.map(({ id, label, ariaLabel, href, network, Icon }) => (
        <a
          key={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          title={label}
          onClick={() => track("social_click", { network })}
          className={cn(
            "inline-flex touch-manipulation items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
            showLabels ? "min-h-10 gap-2 px-3.5 py-2 text-xs font-semibold" : "size-10",
            variant === "navy"
              ? "border-primary-foreground/20 bg-navy-soft/80 text-primary-foreground/90 hover:border-gold/60 hover:bg-gold/15 hover:text-gold"
              : "border-border bg-background text-primary shadow-2xs hover:border-gold hover:bg-secondary/70 hover:text-gold-deep",
          )}
        >
          <Icon className="size-4" />
          {showLabels && <span>{label}</span>}
        </a>
      ))}
    </div>
  );
}
