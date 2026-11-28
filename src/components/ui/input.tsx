import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "glass-input h-8 w-full min-w-0 rounded-lg px-2.5 py-1 text-base text-foreground transition-all outline-none placeholder:text-[#B8D9FF] placeholder:font-semibold hover:border-[#1677FF]/40 focus-visible:border-[#00CFFF] focus-visible:ring-2 focus-visible:ring-[#00CFFF]/25 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-bold file:text-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-[#D0E2F5] aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/25 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }
