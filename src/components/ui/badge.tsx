import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-bold whitespace-nowrap transition-all focus-visible:ring-2 focus-visible:ring-primary/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/30 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "bg-[#04122A]/55 text-[#00D5FF] ring-1 ring-inset ring-[#00D5FF]/30 [a]:hover:bg-[#04122A]/70 [a]:hover:text-[#FFFFFF]",
        secondary:
          "bg-white/[0.06] text-[#F1F6FF] ring-1 ring-inset ring-[#1677FF]/18 backdrop-blur-md [a]:hover:bg-[#1677FF]/20",
        destructive:
          "bg-[#04122A]/55 text-[#FF9DB2] ring-1 ring-inset ring-[#FF9DB2]/30 [a]:hover:bg-[#04122A]/70 [a]:hover:text-[#FFFFFF]",
        outline:
          "border-[#1677FF]/25 bg-[#04122A]/35 text-[#D0E2F5] [a]:hover:border-[#00D5FF]/35 [a]:hover:bg-[#04122A]/55 [a]:hover:text-[#00D5FF]",
        ghost: "hover:bg-[#1677FF]/10 hover:text-[#F1F6FF]",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
