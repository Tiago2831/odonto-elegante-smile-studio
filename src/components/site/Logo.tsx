import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="18" className="fill-primary" />
        <path
          d="M16 26Q32 52 48 26"
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          className="stroke-sand"
        />
      </svg>
      <span className="font-display text-2xl font-semibold tracking-tight">{site.name}</span>
    </span>
  );
}
