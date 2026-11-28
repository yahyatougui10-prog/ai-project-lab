import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-[min(var(--radius),0.85rem)] border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-all duration-200 ease-out outline-none select-none hover:-translate-y-px focus-visible:ring-2 focus-visible:ring-[#00D5FF]/65 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-0 active:scale-[0.99] disabled:pointer-events-none disabled:text-[#D0E2F5] aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/30 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "accent-gradient blue-glow font-extrabold text-white hover:brightness-110",
        outline:
          "glass-button border-[#1677FF]/25 font-bold text-[#FFFFFF] hover:border-[#00D5FF]/55 hover:bg-[#1677FF]/15 hover:text-[#FFFFFF] hover:shadow-[0_0_22px_-12px_rgba(0,213,255,0.9)] aria-expanded:border-[#00D5FF]/50 aria-expanded:bg-[#1677FF]/15 aria-expanded:text-[#FFFFFF]",
        secondary:
          "glass-button font-bold text-[#FFFFFF] ring-1 ring-inset ring-[#1677FF]/18 hover:bg-[#1677FF]/12 aria-expanded:bg-[#1677FF]/12 aria-expanded:text-[#FFFFFF]",
        ghost:
          "font-bold text-[#D0E2F5] hover:bg-[#1677FF]/10 hover:text-[#FFFFFF] aria-expanded:bg-[#1677FF]/12 aria-expanded:text-[#FFFFFF]",
        destructive:
          "bg-destructive/10 text-destructive ring-1 ring-inset ring-destructive/20 hover:bg-destructive/20 focus-visible:ring-destructive/40",
        link: "text-[#00D5FF] underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-9 gap-1.5 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-10 gap-1.5 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        icon: "size-9",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-8 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
