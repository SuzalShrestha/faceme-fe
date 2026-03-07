"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChevronRight,
  Images,
  LayoutDashboard,
  LogOut,
  Menu,
  UploadCloud,
} from "lucide-react"

import { BrandLockup } from "@/components/brand/brand-lockup"
import { CreatorSignature } from "@/components/brand/creator-signature"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

interface DashboardLayoutProps {
  children: React.ReactNode
}

const sidebarNavItems = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Upload",
    href: "/dashboard/upload",
    icon: UploadCloud,
  },
  {
    title: "Gallery",
    href: "/dashboard/gallery",
    icon: Images,
  },
]

function getPageMeta(pathname: string) {
  if (pathname.startsWith("/dashboard/gallery/")) {
    return {
      eyebrow: "Cluster detail",
      title: "Person review",
      description: "Review source images and rename the cluster.",
    }
  }

  if (pathname === "/dashboard/upload") {
    return {
      eyebrow: "Upload workspace",
      title: "Upload",
      description: "Add files or a Drive link, then start processing.",
    }
  }

  if (pathname === "/dashboard/gallery") {
    return {
      eyebrow: "People library",
      title: "Gallery",
      description: "Search people and open a cluster.",
    }
  }

  return {
    eyebrow: "Overview",
    title: "Workspace",
    description: "Recent activity and people.",
  }
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const [isMobileOpen, setIsMobileOpen] = React.useState(false)
  const pageMeta = getPageMeta(pathname)

  return (
    <div className="min-h-screen px-3 py-3 sm:px-4">
      <div className="mx-auto flex max-w-[1560px] gap-4 lg:gap-6">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="surface-panel sticky top-3 flex h-[calc(100vh-1.5rem)] flex-col rounded-[32px] p-4">
            <div className="px-2 pt-2">
              <BrandLockup href="/dashboard" subtitle="Photo grouping workspace" />
            </div>

            <nav className="mt-8 grid gap-2">
              {sidebarNavItems.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`))

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group rounded-[24px] px-4 py-3.5 transition",
                      active
                        ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-[0_20px_40px_-28px_oklch(0.54_0.08_199/0.8)]"
                        : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex size-10 items-center justify-center rounded-2xl transition",
                          active
                            ? "bg-white/16 text-sidebar-primary-foreground"
                            : "bg-background/85 text-primary group-hover:bg-background"
                        )}
                      >
                        <item.icon className="h-4 w-4" />
                      </span>
                      <p className="text-sm font-semibold tracking-[-0.02em]">
                        {item.title}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </nav>

            <div className="mt-auto">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="h-auto w-full justify-start rounded-[24px] border-border/75 px-3 py-3"
                  >
                    <Avatar size="lg" className="size-10">
                      <AvatarImage src="" alt={user?.name || "User"} />
                      <AvatarFallback>{user?.name?.charAt(0) || "U"}</AvatarFallback>
                    </Avatar>
                    <div className="flex min-w-0 flex-1 flex-col items-start">
                      <span className="truncate text-sm font-semibold text-foreground">
                        {user?.name || "User"}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {user?.email || "user@example.com"}
                      </span>
                    </div>
                    <ChevronRight className="ml-2 h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64 rounded-2xl">
                  <DropdownMenuLabel>My account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="cursor-pointer text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <header className="surface-panel flex items-center justify-between rounded-[28px] px-4 py-3 lg:hidden">
            <div className="flex items-center gap-3">
              <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon-sm">
                    <Menu className="h-4 w-4" />
                    <span className="sr-only">Toggle navigation</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-0">
                  <SheetHeader className="border-b border-border/75 px-5 py-5">
                    <SheetTitle>
                      <BrandLockup href="/dashboard" subtitle="Photo grouping workspace" />
                    </SheetTitle>
                  </SheetHeader>
                  <div className="flex h-full flex-col px-4 py-4">
                    <nav className="grid gap-2">
                      {sidebarNavItems.map((item) => {
                        const active =
                          pathname === item.href ||
                          (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`))

                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMobileOpen(false)}
                            className={cn(
                              "rounded-[22px] px-4 py-3.5 transition",
                              active
                                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                                : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                            )}
                          >
                            <div className="flex items-center gap-3">
                              <span className="mt-0.5 flex size-10 items-center justify-center rounded-2xl bg-background/90 text-primary">
                                <item.icon className="h-4 w-4" />
                              </span>
                              <p className="text-sm font-semibold tracking-[-0.02em]">
                                {item.title}
                              </p>
                            </div>
                          </Link>
                        )
                      })}
                    </nav>

                    <div className="mt-auto space-y-3 border-t border-border/75 pt-4">
                      <div className="flex items-center gap-3 rounded-[22px] bg-secondary/70 px-3 py-3">
                        <Avatar>
                          <AvatarImage src="" alt={user?.name || "User"} />
                          <AvatarFallback>{user?.name?.charAt(0) || "U"}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {user?.name || "User"}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {user?.email}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-destructive"
                        onClick={() => {
                          logout()
                          setIsMobileOpen(false)
                        }}
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Log out
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
              <BrandLockup href="/dashboard" compact subtitle="Photo grouping workspace" />
            </div>
            <Button asChild size="sm">
              <Link href="/dashboard/upload">Upload</Link>
            </Button>
          </header>

          <div className="surface-panel flex min-h-[calc(100vh-1.5rem)] flex-1 flex-col rounded-[32px]">
            <div className="flex flex-col gap-4 border-b border-border/75 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  {pageMeta.eyebrow}
                </p>
                <div>
                  <h1 className="text-2xl font-semibold tracking-[-0.04em] text-foreground sm:text-3xl">
                    {pageMeta.title}
                  </h1>
                  {pageMeta.description ? (
                    <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
                      {pageMeta.description}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="hidden items-center gap-3 sm:flex">
                <span className="rounded-full bg-secondary px-3 py-2 text-sm text-muted-foreground">
                  {user?.email}
                </span>
                <Button asChild>
                  <Link href="/dashboard/upload">New upload</Link>
                </Button>
              </div>
            </div>

            <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
              {children}
            </main>

            <div className="border-t border-border/75 px-5 py-4 sm:px-7">
              <CreatorSignature />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
