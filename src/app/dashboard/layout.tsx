"use client";

import { useAuth } from "@/lib/auth-context";
import { BrandLockup } from "@/components/brand/brand-lockup";
import DashboardLayout from "@/components/layout/dashboard-layout";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="surface-panel w-full max-w-md rounded-[32px] px-8 py-10 text-center">
          <div className="flex justify-center">
            <BrandLockup href="/" compact subtitle="Photo grouping workspace" />
          </div>
          <div className="mt-6 space-y-3">
            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary" />
            <p className="text-base font-medium tracking-[-0.02em] text-foreground">
              Preparing your workspace
            </p>
            <p className="text-sm text-muted-foreground">
              Restoring your session and loading the dashboard shell.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Auth redirect handled by context
  }

  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
}
