import { MessageSquareText } from "lucide-react";
import { smsHref, onSmsClick } from "@/lib/sms";
import { cn } from "@/lib/utils";

type Props = {
  location: string;
  variant?: "gold" | "navy" | "outline-light";
  className?: string;
  label?: string;
  tabIndex?: number;
};

export function SmsButton({
  location,
  variant = "gold",
  className,
  label = "Text Us — Free Estimate",
  tabIndex,
}: Props) {
  const styles = {
    gold: "bg-gold text-primary hover:bg-gold/90",
    navy: "bg-primary text-primary-foreground hover:bg-navy-soft",
    "outline-light":
      "border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10",
  }[variant];
  return (
    <a
      href={smsHref()}
      onClick={onSmsClick(location)}
      tabIndex={tabIndex}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        styles,
        className,
      )}
    >
      <MessageSquareText className="size-4 shrink-0" aria-hidden />
      {label}
    </a>
  );
}
