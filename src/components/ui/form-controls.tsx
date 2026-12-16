import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-lg border border-[rgba(0,229,255,0.2)] bg-[#0A1020]/90 px-3.5 py-2 text-sm text-white placeholder:text-[#6C778D] transition-colors focus-visible:outline-none focus-visible:border-[#00E5FF] focus-visible:ring-2 focus-visible:ring-[#00E5FF]/20 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[120px] w-full rounded-lg border border-[rgba(0,229,255,0.2)] bg-[#0A1020]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-[#6C778D] transition-colors focus-visible:outline-none focus-visible:border-[#00E5FF] focus-visible:ring-2 focus-visible:ring-[#00E5FF]/20 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => {
  return (
    <select
      className={cn(
        "flex h-11 w-full rounded-lg border border-[rgba(0,229,255,0.2)] bg-[#0A1020]/90 px-3.5 py-2 text-sm text-white transition-colors focus-visible:outline-none focus-visible:border-[#00E5FF] focus-visible:ring-2 focus-visible:ring-[#00E5FF]/20 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    >
      {children}
    </select>
  );
});
Select.displayName = "Select";

export { Input, Textarea, Select };
