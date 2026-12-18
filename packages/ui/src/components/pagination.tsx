import { withIcons, type IconSettings } from "../icon-provider.js"
import * as React from "react"
import { cn } from "../lib/utils.js"

import { Button } from "./button.js"
import { ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon, Ellipsis as MoreHorizontalIcon } from "../icons.js"

function Pagination({ iconPack, iconStroke, className, ...props }: IconSettings & React.ComponentProps<"nav">) {
  return withIcons({ iconPack, iconStroke },
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  )
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

type PaginationLinkProps = {
  isActive?: boolean
} & Pick<React.ComponentProps<typeof Button>, "size"> &
  React.ComponentProps<"a">

function PaginationLink({
  className,
  isActive,
  size = "icon",
  ...props
}: PaginationLinkProps) {
  return (
    <Button
      asChild
      variant={isActive ? "outline" : "ghost"}
      size={size}
      className={cn(className)}
    >
      <a
        aria-current={isActive ? "page" : undefined}
        data-slot="pagination-link"
        data-active={isActive}
        {...props}
      />
    </Button>
  )
}

function PaginationPrevious({
  iconPack,
  iconStroke,
  className,
  text = "Previous",
  ...props
}: IconSettings & React.ComponentProps<typeof PaginationLink> & { text?: string }) {
  return withIcons({ iconPack, iconStroke },
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn("pl-2!", className)}
      {...props}
    >
      <ChevronLeftIcon data-icon="inline-start"
        className="ebobo-rtl-flip" />
      <span className="hidden sm:block">{text}</span>
    </PaginationLink>
  )
}

function PaginationNext({
  iconPack,
  iconStroke,
  className,
  text = "Next",
  ...props
}: IconSettings & React.ComponentProps<typeof PaginationLink> & { text?: string }) {
  return withIcons({ iconPack, iconStroke },
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn("pr-2!", className)}
      {...props}
    >
      <span className="hidden sm:block">{text}</span>
      <ChevronRightIcon data-icon="inline-end"
        className="ebobo-rtl-flip" />
    </PaginationLink>
  )
}

function PaginationEllipsis({
  iconPack,
  iconStroke,
  className,
  ...props
}: IconSettings & React.ComponentProps<"span">) {
  return withIcons({ iconPack, iconStroke },
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn(
        "flex size-9 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <MoreHorizontalIcon />
      <span className="sr-only">More pages</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}
