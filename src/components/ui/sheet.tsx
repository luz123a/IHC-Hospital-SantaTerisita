import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/* Sheet = menú lateral para la navegación colapsada en móvil y tableta. */
const Sheet = DialogPrimitive.Root;
const SheetTrigger = DialogPrimitive.Trigger;
const SheetClose = DialogPrimitive.Close;

function SheetContent({ className, children, closeLabel = "Cerrar menú", ...props }: React.ComponentProps<typeof DialogPrimitive.Content> & { closeLabel?: string }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#0b2a1e]/60" />
      <DialogPrimitive.Content data-slot="sheet-content" className={cn("fixed inset-y-0 right-0 z-50 flex w-[min(88vw,360px)] flex-col gap-2 overflow-y-auto bg-card p-4 shadow-raised", className)} {...props}>
        {children}
        <DialogPrimitive.Close aria-label={closeLabel} className="absolute top-3 right-3 grid size-11 place-items-center rounded-lg border border-border">
          <X className="size-5" aria-hidden="true" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
const SheetTitle = DialogPrimitive.Title;
const SheetDescription = DialogPrimitive.Description;
export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetTitle, SheetDescription };
