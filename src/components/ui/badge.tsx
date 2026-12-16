import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        primary: "bg-[#dfeafc] text-[#114189]",
        violet: "bg-[#6c3be8]/10 text-[#6c3be8]",
        tint: "bg-[#eff3fa] text-[#0062e3] border border-[#dde3ed]",
        neutral: "bg-[#eff3fa] text-[#27324b]",
        dark: "bg-white/10 text-white border border-white/15",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
