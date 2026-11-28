"use client"

import * as React from "react"
import { cn } from "cn"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-bold select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:text-[#D0E2F5] peer-disabled:cursor-not-allowed peer-disabled:text-[#D0E2F5]",
        className
      )}
      {...props}
    />
  )
}

export { Label }
