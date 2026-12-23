import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* Semejanza (Gestalt): todos los botones de la misma jerarquía comparten exactamente el mismo estilo. */
const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 px-6 text-base font-extrabold whitespace-nowrap transition-colors disabled:pointer-events-none disabled:border-[#d6dcda] disabled:bg-[#d6dcda] disabled:text-[#52615b] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-primary bg-primary text-primary-foreground shadow-[0_7px_18px_rgba(204,72,0,.2)] hover:border-primary-hover hover:bg-primary-hover",
        secondary: "border-[#6b8f7e] bg-card text-secondary-foreground hover:border-brand-dark hover:bg-brand-soft",
        destructive: "border-destructive bg-destructive text-destructive-foreground hover:opacity-90",
        ghost: "border-transparent bg-transparent text-brand hover:bg-brand-soft",
        link: "min-h-0 border-0 px-0 text-brand underline-offset-4 hover:underline",
      },
      size: {
        default: "",
        sm: "min-h-11 px-4 text-[0.95rem]",
        icon: "size-12 px-0",
      },
      block: { true: "w-full", false: "" },
    },
    defaultVariants: { variant: "default", size: "default", block: false },
  },
);

export interface ButtonProps extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({ className, variant, size, block, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, block }), className)} {...props} />;
}

export { Button, buttonVariants };
