import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-sans text-[0.62rem] font-medium uppercase tracking-[0.18em] transition-colors",
  {
    variants: {
      variant: {
        gold: "rounded-sm bg-accent px-2.5 py-1 text-accent-foreground",
        emerald: "rounded-sm bg-primary px-2.5 py-1 text-primary-foreground",
        outline:
          "rounded-sm border border-gold/50 bg-background/80 px-2.5 py-1 text-foreground backdrop-blur",
      },
    },
    defaultVariants: {
      variant: "gold",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
