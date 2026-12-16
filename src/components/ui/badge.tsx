import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        cyan: "border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#00E5FF]",
        blue: "border-[#3882F6]/35 bg-[#3882F6]/12 text-[#60A5FA]",
        purple: "border-[#885CF6]/35 bg-[#885CF6]/12 text-[#A78BFA]",
        neutral: "border-white/10 bg-white/5 text-[#A7B0C0]",
      },
    },
    defaultVariants: {
      variant: "cyan",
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
