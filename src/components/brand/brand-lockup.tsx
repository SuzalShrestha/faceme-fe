/* eslint-disable @next/next/no-img-element */

import Link from "next/link"

import { cn } from "@/lib/utils"

interface BrandLockupProps {
  href?: string
  className?: string
  compact?: boolean
  subtitle?: string
  tone?: "default" | "inverse"
}

function BrandLockup({
  href = "/",
  className,
  compact = false,
  subtitle,
  tone = "default",
}: BrandLockupProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="flex size-11 items-center justify-center rounded-2xl border border-border/80 bg-card/90 p-2 shadow-soft">
        <img
          src="/face-me-logo.png"
          alt="FaceMe"
          className="h-full w-full rounded-xl object-contain"
        />
      </span>
      <span className="flex flex-col">
        <span
          className={cn(
            "text-lg font-semibold tracking-[-0.03em]",
            tone === "inverse" ? "text-white" : "text-foreground"
          )}
        >
          FaceMe
        </span>
        {!compact && subtitle ? (
          <span
            className={cn(
              "text-sm",
              tone === "inverse" ? "text-white/70" : "text-muted-foreground"
            )}
          >
            {subtitle}
          </span>
        ) : null}
      </span>
    </span>
  )

  return (
    <Link href={href} className="inline-flex">
      {content}
    </Link>
  )
}

export { BrandLockup }
