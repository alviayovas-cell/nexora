import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0062e3]/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#0062e3] text-white shadow-sm hover:bg-[#0051be] hover:shadow-md",
        gradient:
          "bg-gradient-to-r from-[#0062e3] to-[#6c3be8] text-white shadow-sm hover:brightness-105 hover:shadow-md",
        outline:
          "border border-[#d2d9e4] bg-white text-[#111729] hover:border-[#0062e3] hover:text-[#0062e3]",
        darkOutline:
          "border border-white/20 bg-white/10 text-white hover:bg-white hover:text-[#111729]",
        ghost:
          "text-[#27324b] hover:text-[#0062e3] hover:bg-[#eff3fa]",
      },
      size: {
        default: "px-6 py-3",
        sm: "px-4 py-2 text-xs",
        lg: "px-7 py-3.5 text-sm sm:text-base",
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
