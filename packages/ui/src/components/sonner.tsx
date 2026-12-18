"use client"

import { withIcons, type IconSettings } from "../icon-provider.js"
import { useEboboTheme } from "../provider.js"
import { Toaster as Sonner, type ToasterProps } from "sonner"

import { CircleCheck as CircleCheckIcon, Info as InfoIcon, Loader2 as Loader2Icon, OctagonX as OctagonXIcon, TriangleAlert as TriangleAlertIcon } from "../icons.js"

function Toaster({ iconPack, iconStroke, ...props }: IconSettings & ToasterProps) {
  const theme = useEboboTheme()

  return withIcons({ iconPack, iconStroke },
    <Sonner
      theme={theme}
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4" />
        ),
        info: (
          <InfoIcon className="size-4" />
        ),
        warning: (
          <TriangleAlertIcon className="size-4" />
        ),
        error: (
          <OctagonXIcon className="size-4" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin" />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
