import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-sm font-bold", {
  variants: {
    variant: {
      default: "border-success-border bg-success-bg text-success-fg",
      muted: "border-border bg-muted text-muted-foreground",
      warning: "border-warning-border bg-warning-bg text-warning-fg",
    },
  },
  defaultVariants: { variant: "default" },
});
function Badge({ className, variant, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}
export { Badge };
