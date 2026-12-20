"use client"

import * as React from "react"
import { cn } from "../lib/utils.js"
import { Switch as SwitchPrimitive } from "radix-ui"

function Switch({
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
  variant?: "default" | "ios"
}) {
  const ios = variant === "ios"
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      data-variant={variant}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent shadow-[var(--ebobo-switch-shadow,var(--shadow-xs))] motion-reduce:transition-none outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-checked:bg-[image:var(--ebobo-primary-image)] data-checked:bg-origin-border data-checked:bg-no-repeat data-disabled:cursor-not-allowed data-disabled:opacity-50",
        ios
          ? "transition-[background-color,box-shadow] data-[size=default]:h-[28px] data-[size=default]:w-[63px] data-[size=default]:p-[2px] data-[size=sm]:h-[20px] data-[size=sm]:w-[45px] data-[size=sm]:p-px"
          : "transition-all data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px]",
        "data-unchecked:bg-muted-foreground/30 dark:data-unchecked:bg-muted-foreground/40",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block rounded-full motion-reduce:transition-none data-checked:bg-[var(--ebobo-switch-thumb,var(--primary-foreground))]",
          ios
            ? "relative start-0 h-full w-[65%] bg-white shadow-[var(--ebobo-switch-thumb-shadow,var(--shadow-xs))] ring-[length:var(--ebobo-switch-ring,1px)] ring-foreground/5 transition-[inset-inline-start,scale,opacity] duration-200 ease-out data-checked:start-[35%] motion-safe:group-active/switch:scale-[1.08] group-active/switch:opacity-85"
            : "bg-[var(--ebobo-switch-thumb,var(--background))] shadow-[var(--ebobo-switch-thumb-shadow,0_0_#0000)] ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 data-checked:translate-x-[calc(100%-2px)] rtl:data-checked:-translate-x-[calc(100%-2px)] dark:data-unchecked:bg-[var(--ebobo-switch-thumb,var(--foreground))]"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
