import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* Codificación redundante: color + borde + icono (lo pone quien lo usa) + texto. */
const alertVariants = cva("flex items-start gap-3 rounded-lg border-2 p-3.5 text-base leading-6 [&>svg]:mt-0.5 [&>svg]:size-5 [&>svg]:shrink-0", {
  variants: {
    variant: {
      info: "border-success-border bg-success-bg text-success-fg",
      success: "border-success-border bg-success-bg text-success-fg",
      warning: "border-warning-border bg-warning-bg text-warning-fg",
      destructive: "border-destructive bg-[#fef3f2] text-[#912018]",
    },
  },
  defaultVariants: { variant: "info" },
});

function Alert({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return <div data-slot="alert" role="status" className={cn(alertVariants({ variant }), className)} {...props} />;
}
export { Alert };
