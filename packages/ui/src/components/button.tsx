import { withIcons, type IconSettings } from "../icon-provider.js"
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/utils.js"
import { Slot } from "radix-ui"

// An inset tint remains visible over opaque gradients and leaves content and elevation intact.
const primary =
  "ebobo-primary bg-primary bg-clip-border bg-origin-border bg-no-repeat shadow-(--ebobo-shadow-primary) hover:inset-shadow-[var(--ebobo-button-overlay,0_0_0_100vmax_rgb(255_255_255/10%))] bg-[image:var(--ebobo-button-fill,none)] text-primary-foreground"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary,
        default: primary, // Compatibility with existing variant="default" callers.
        outline:
          "border-border bg-background shadow-xs hover:bg-[color-mix(in_srgb,var(--background),var(--ebobo-hover-ink,white)_10%)] hover:border-[color-mix(in_srgb,var(--border),var(--ebobo-hover-ink,white)_40%)] hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_srgb,var(--secondary),var(--ebobo-hover-ink,white)_15%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-[color-mix(in_srgb,var(--muted),var(--ebobo-hover-ink,white)_10%)] hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground",
        destructive:
          "bg-destructive/10 text-destructive hover:inset-shadow-[0_0_0_100vmax_color-mix(in_srgb,var(--ebobo-hover-ink,white)_15%,transparent)] focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40",
        link: "text-primary-ink underline-offset-4 hover:underline hover:text-[color:color-mix(in_srgb,var(--ebobo-primary-ink,var(--primary)),var(--ebobo-hover-ink,white)_8%)]",
      },
      hover: {
        lighten: "[--ebobo-local-flow:none] [--ebobo-hover-ink:white] [--ebobo-button-overlay:var(--ebobo-button-lighten,0_0_0_100vmax_rgb(255_255_255/10%))]",
        darken: "[--ebobo-local-flow:none] [--ebobo-hover-ink:black] [--ebobo-button-overlay:var(--ebobo-button-darken,0_0_0_100vmax_rgb(0_0_0/10%))]",
      },
      gradient: {
        true: "[--ebobo-button-flow:var(--ebobo-mesh-flow,none)] [--ebobo-button-fill:var(--ebobo-primary-image,var(--ebobo-button-gradient))]",
        false: "[--ebobo-button-flow:none] [--ebobo-button-fill:none]",
      },
      size: {
        default:
          "h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
        lg: "h-10 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-9",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-8 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-md",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

function Button({
  iconPack,
  iconStroke,
  className,
  variant = "primary",
  hover,
  gradient,
  size = "default",
  asChild = false,
  ...props
}: IconSettings & React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return withIcons({ iconPack, iconStroke },
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, gradient, hover, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
