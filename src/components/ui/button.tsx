import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]/60 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#3882F6] text-white shadow-[0_0_24px_-4px_rgba(56,130,246,0.55)] hover:bg-[#2563EB] hover:shadow-[0_0_28px_-2px_rgba(0,229,255,0.5)] border border-[#00E5FF]/30",
        neon:
          "bg-gradient-to-r from-[#00E5FF] via-[#3882F6] to-[#885CF6] text-[#050510] font-bold shadow-[0_0_24px_-4px_rgba(0,229,255,0.55)] hover:brightness-110",
        outline:
          "border border-[rgba(0,229,255,0.3)] bg-[#10182A]/70 text-white hover:border-[#00E5FF] hover:bg-[#10182A] hover:text-[#00E5FF] hover:shadow-[0_0_20px_-6px_rgba(0,229,255,0.45)]",
        ghost:
          "text-[#A7B0C0] hover:text-[#00E5FF] hover:bg-[#10182A]/60",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-3.5 text-xs",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
