import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root data-slot="switch" className={cn("inline-flex h-[30px] w-[52px] shrink-0 items-center rounded-full bg-[#7d8f87] p-[3px] transition-colors data-[state=checked]:bg-brand", className)} {...props}>
      <SwitchPrimitive.Thumb className="block size-6 rounded-full bg-white transition-transform data-[state=checked]:translate-x-[22px]" />
    </SwitchPrimitive.Root>
  );
}
export { Switch };
