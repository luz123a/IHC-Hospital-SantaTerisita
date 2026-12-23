import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-[54px] w-full min-w-0 rounded-lg border border-input bg-card px-3.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/20 focus-visible:outline-none disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
export { Input };
