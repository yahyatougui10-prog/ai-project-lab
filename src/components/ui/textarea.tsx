import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "glass-input flex field-sizing-content min-h-16 w-full rounded-lg px-2.5 py-2 text-base text-foreground transition-all outline-none placeholder:text-[#B8D9FF] placeholder:font-semibold hover:border-[#1677FF]/40 focus-visible:border-[#00CFFF] focus-visible:ring-2 focus-visible:ring-[#00CFFF]/25 disabled:cursor-not-allowed disabled:text-[#D0E2F5] aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/25 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
