import type { ReactNode } from "react"

import { type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

interface StatusBannerProps {
  icon: LucideIcon
  title: string
  description?: string
  tone?: "neutral" | "success" | "error"
  className?: string
  action?: ReactNode
}

const toneClasses = {
  neutral:
    "border-border/80 bg-secondary/60 text-foreground",
  success:
    "border-emerald-200/70 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-100",
  error:
    "border-destructive/20 bg-destructive/10 text-destructive dark:border-destructive/30 dark:bg-destructive/12",
}

function StatusBanner({
  icon: Icon,
  title,
  description,
  tone = "neutral",
  className,
  action,
}: StatusBannerProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-2xl border px-4 py-3.5 sm:flex-row sm:items-start sm:justify-between",
        toneClasses[tone],
        className
      )}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-background/70">
          <Icon className="h-4 w-4" />
        </span>
        <div className="space-y-0.5">
          <p className="text-sm font-semibold tracking-[-0.01em]">{title}</p>
          {description ? (
            <p className="text-sm leading-5 opacity-80">
              {description}
            </p>
          ) : null}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

export { StatusBanner }
