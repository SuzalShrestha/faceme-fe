import { type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: number | string
  helper?: string
  className?: string
}

function StatCard({
  icon: Icon,
  label,
  value,
  helper,
  className,
}: StatCardProps) {
  return (
    <Card className={cn("surface-panel gap-0 p-0", className)}>
      <CardContent className="flex items-start justify-between gap-4 p-5">
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {label}
          </p>
          <p className="text-3xl font-semibold tracking-[-0.03em] text-foreground">
            {value}
          </p>
          {helper ? (
            <p className="max-w-[16rem] text-xs leading-5 text-muted-foreground">
              {helper}
            </p>
          ) : null}
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Icon className="h-4 w-4" />
        </span>
      </CardContent>
    </Card>
  )
}

export { StatCard }
