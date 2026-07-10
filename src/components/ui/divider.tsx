import { DiamondMark } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/**
 * Gold hairline rule with a centred diamond ornament — a signature
 * separator used between sections and headings.
 */
export function Divider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-4", className)} aria-hidden>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60 sm:w-24" />
      <DiamondMark className="size-3.5 text-gold" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60 sm:w-24" />
    </div>
  );
}
