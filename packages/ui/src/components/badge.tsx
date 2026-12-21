import { withIcons, type IconSettings } from "../icon-provider.js"
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/utils.js"
import { Slot } from "radix-ui"
import type { PaletteColor } from "@ebobo/tokens"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary bg-[image:var(--ebobo-primary-image)] bg-origin-border bg-no-repeat text-primary-foreground [a]:hover:bg-primary/80",
        soft:
          "bg-(--ebobo-tone-50) border-(--ebobo-tone-200) text-black/85 [&:is(a,button)]:hover:bg-(--ebobo-tone-100) dark:bg-(--ebobo-tone-950) dark:border-(--ebobo-tone-800) dark:text-white/85 dark:[&:is(a,button)]:hover:bg-(--ebobo-tone-900)",
        solid:
          "bg-(--ebobo-tone-700) text-white [&:is(a,button)]:hover:bg-(--ebobo-tone-800) dark:bg-(--ebobo-tone-300) dark:text-(color:--ebobo-tone-950) dark:[&:is(a,button)]:hover:bg-(--ebobo-tone-200)",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
        outline:
          "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        ghost:
          "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-primary-ink underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export type BadgeProps = IconSettings & Omit<React.ComponentProps<"span">, "color"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean; color?: PaletteColor }

function Badge({
  iconPack,
  iconStroke,
  className,
  color,
  variant = color ? "soft" : "default",
  asChild = false,
  ...props
}: BadgeProps) {
  const Comp = asChild ? Slot.Root : "span"

  return withIcons({ iconPack, iconStroke },
    <Comp
      data-slot="badge"
      data-variant={variant}
      data-ebobo-color={variant === "soft" || variant === "solid" ? color ?? "gray" : undefined}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
