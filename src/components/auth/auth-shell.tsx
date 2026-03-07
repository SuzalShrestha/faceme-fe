import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { BrandLockup } from "@/components/brand/brand-lockup"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"

interface AuthHighlight {
  title: string
  description: string
}

interface AuthShellProps {
  panelEyebrow: string
  panelTitle: string
  panelDescription: string
  highlights: AuthHighlight[]
  formTitle: string
  formDescription: string
  children: ReactNode
  footer: ReactNode
}

function AuthShell({
  panelEyebrow,
  panelTitle,
  panelDescription,
  highlights,
  formTitle,
  formDescription,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 page-grid opacity-40 [mask-image:linear-gradient(to_bottom,white,transparent_82%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(circle_at_top,_oklch(0.92_0.03_192/0.32),transparent_62%)]" />

      <div className="mx-auto grid min-h-screen max-w-7xl gap-6 px-4 py-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-8">
        <aside className="surface-panel noise-overlay hidden flex-col justify-between rounded-[32px] px-8 py-8 lg:flex">
          <div className="space-y-14">
            <BrandLockup
              href="/"
              subtitle="Photo grouping workspace"
            />
            <div className="max-w-xl space-y-6">
              <span className="inline-flex rounded-full border border-border/80 bg-background/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                {panelEyebrow}
              </span>
              <div className="space-y-4">
                <h1 className="font-display text-6xl leading-[0.92] tracking-[-0.05em] text-foreground">
                  {panelTitle}
                </h1>
                <p className="max-w-lg text-base leading-8 text-muted-foreground">
                  {panelDescription}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3">
            {highlights.map((highlight) => (
              <div
                key={highlight.title}
                className="rounded-[24px] border border-border/75 bg-background/78 px-5 py-4"
              >
                <p className="text-sm font-semibold tracking-[-0.02em] text-foreground">
                  {highlight.title}
                </p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </aside>

        <div className="flex items-center justify-center">
          <div className="w-full max-w-lg space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>

            <Card className="surface-panel overflow-hidden border-border/75">
              <CardHeader className="space-y-6 px-7 pt-7 sm:px-8 sm:pt-8">
                <BrandLockup href="/" compact subtitle="Photo grouping workspace" />
                <div className="space-y-2">
                  <h2 className="text-3xl font-semibold tracking-[-0.04em] text-foreground">
                    {formTitle}
                  </h2>
                  <p className="text-sm leading-7 text-muted-foreground">
                    {formDescription}
                  </p>
                </div>
              </CardHeader>
              <CardContent className="px-7 pb-2 sm:px-8">{children}</CardContent>
              <CardFooter className="border-t border-border/75 px-7 py-5 sm:px-8">
                {footer}
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export { AuthShell }
