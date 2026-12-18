import { withIcons, type IconSettings } from "../icon-provider.js"
import { Loader2 as Loader2Icon } from "../icons.js"
import { cn } from "../lib/utils.js"


function Spinner({ iconPack, iconStroke, className, ...props }: IconSettings & React.ComponentProps<"svg">) {
  return withIcons({ iconPack, iconStroke },
    <Loader2Icon
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  )
}

export { Spinner }
