/* eslint-disable @next/next/no-img-element */

import Link from "next/link"
import { User } from "lucide-react"

import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"

interface MediaTileProps {
  title: string
  subtitle?: string
  imageUrl?: string | null
  href?: string
  className?: string
  aspect?: "square" | "portrait" | "landscape"
  fallbackLabel?: string
}

const aspectClasses = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  landscape: "aspect-[5/3]",
}

function MediaTile({
  title,
  subtitle,
  imageUrl,
  href,
  className,
  aspect = "square",
  fallbackLabel,
}: MediaTileProps) {
  const content = (
    <Card
      className={cn(
        "surface-panel group gap-0 overflow-hidden p-0 transition duration-200 hover:-translate-y-1 hover:shadow-[0_28px_54px_-32px_oklch(0.28_0.025_248/0.32)]",
        className
      )}
    >
      <div className={cn("surface-muted relative overflow-hidden", aspectClasses[aspect])}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-secondary text-muted-foreground">
            {fallbackLabel ? (
              <span className="text-2xl font-semibold tracking-[-0.03em]">
                {fallbackLabel}
              </span>
            ) : (
              <User className="h-8 w-8" />
            )}
          </div>
        )}
      </div>
      <div className="space-y-1 px-4 py-4">
        <p className="truncate text-sm font-semibold tracking-[-0.01em] text-foreground">
          {title}
        </p>
        {subtitle ? (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        ) : null}
      </div>
    </Card>
  )

  if (!href) {
    return content
  }

  return (
    <Link href={href} className="block">
      {content}
    </Link>
  )
}

export { MediaTile }
