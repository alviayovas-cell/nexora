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
        "flex h-11 w-full rounded-xl border border-[#d2d9e4] bg-[#fbfcff] px-3.5 py-2 text-sm text-[#111729] placeholder:text-[#8690a3] transition-colors focus-visible:outline-none focus-visible:border-[#0062e3] focus-visible:ring-2 focus-visible:ring-[#0062e3]/15 disabled:cursor-not-allowed disabled:opacity-50",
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
        "flex min-h-[120px] w-full rounded-xl border border-[#d2d9e4] bg-[#fbfcff] px-3.5 py-2.5 text-sm text-[#111729] placeholder:text-[#8690a3] transition-colors focus-visible:outline-none focus-visible:border-[#0062e3] focus-visible:ring-2 focus-visible:ring-[#0062e3]/15 disabled:cursor-not-allowed disabled:opacity-50",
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
        "flex h-11 w-full rounded-xl border border-[#d2d9e4] bg-[#fbfcff] px-3.5 py-2 text-sm text-[#111729] transition-colors focus-visible:outline-none focus-visible:border-[#0062e3] focus-visible:ring-2 focus-visible:ring-[#0062e3]/15 disabled:cursor-not-allowed disabled:opacity-50",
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
