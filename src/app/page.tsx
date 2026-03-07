"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CloudUpload,
  FolderKanban,
  ScanFace,
  ShieldCheck,
  Users,
} from "lucide-react";

import { BrandLockup } from "@/components/brand/brand-lockup";
import { CreatorSignature } from "@/components/brand/creator-signature";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MediaTile } from "@/components/ui/media-tile";
import { SectionHeader } from "@/components/ui/section-header";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const features = [
  {
    icon: ScanFace,
    title: "Reliable face extraction",
    description:
      "Process original photos without changing the source files.",
  },
  {
    icon: Users,
    title: "People-first review",
    description:
      "Browse clusters, inspect images, and rename people in place.",
  },
  {
    icon: CloudUpload,
    title: "Flexible ingest",
    description:
      "Use direct uploads or bring Drive into the same workflow.",
  },
  {
    icon: ShieldCheck,
    title: "Session-based access",
    description:
      "Keep the review workspace private with authenticated access.",
  },
];

const steps = [
  {
    number: "01",
    title: "Bring in a batch",
    description: "Upload files or add a shared Drive link.",
  },
  {
    number: "02",
    title: "Process in the background",
    description: "Follow uploads, detection, and clustering in one place.",
  },
  {
    number: "03",
    title: "Review by person",
    description: "Open clusters, rename them, and review source images.",
  },
];

const proofPoints = [
  "Session auth",
  "Background jobs",
  "Local or Azure storage",
];

const previewPeople = [
  { title: "Priya Rana", subtitle: "18 source images", fallbackLabel: "PR" },
];

export default function LandingPage() {
  const { user, loading } = useAuth();
  const isLoggedIn = !loading && !!user;
  const primaryHref = isLoggedIn ? "/dashboard" : "/signup";

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 page-grid opacity-35 [mask-image:linear-gradient(to_bottom,white,transparent_84%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top,_oklch(0.92_0.03_192/0.35),transparent_64%)]" />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <motion.nav
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="surface-panel flex items-center justify-between rounded-[28px] px-4 py-3 sm:px-5"
        >
          <BrandLockup href="/" subtitle="Photo grouping workspace" />
          <div className="flex items-center gap-2">
            {!isLoggedIn ? (
              <Button asChild variant="ghost" size="sm">
                <Link href="/signin">Sign in</Link>
              </Button>
            ) : null}
            <Button asChild size="sm">
              <Link href={primaryHref}>{isLoggedIn ? "Open dashboard" : "Get started"}</Link>
            </Button>
          </div>
        </motion.nav>

        <main className="space-y-24 pb-8 pt-10 lg:pt-16">
          <section className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="space-y-8"
            >
              <div className="space-y-5">
                <span className="inline-flex rounded-full border border-border/80 bg-background/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Face review workspace
                </span>
                <div className="space-y-4">
                  <h1 className="font-display max-w-4xl text-5xl leading-[0.92] tracking-[-0.06em] text-foreground sm:text-6xl lg:text-7xl">
                    Organize people across your photo library.
                  </h1>
                  <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                    Upload a batch, let FaceMe process it, and review clusters
                    in one focused workspace.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="min-w-[11rem]">
                  <Link href={primaryHref}>
                    {isLoggedIn ? "Go to workspace" : "Start organizing"}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href={isLoggedIn ? "/dashboard/gallery" : "/signin"}>
                    {isLoggedIn ? "Open gallery" : "Sign in"}
                  </Link>
                </Button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {proofPoints.map((point) => (
                  <div
                    key={point}
                    className="surface-panel flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative min-h-[36rem] rounded-[38px] border border-border/75 bg-[linear-gradient(180deg,oklch(0.995_0.004_78/0.96),oklch(0.976_0.009_78/0.92))] p-3 shadow-soft sm:min-h-[40rem] sm:p-5 lg:min-h-[42rem] lg:p-6">
                <div className="relative h-[21rem] overflow-hidden rounded-[30px] border border-border/65 bg-[oklch(0.988_0.005_78/0.8)] sm:h-[24rem] lg:h-[27rem]">
                  <Image
                    src="/hero.jpg"
                    alt="Hand-drawn illustration"
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 46vw"
                    className="object-cover object-center opacity-95 saturate-[0.82] sepia-[0.16] contrast-[0.98]"
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_oklch(0.99_0.004_78/0.28),transparent_42%)]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.989_0.004_78/0.16),oklch(0.989_0.004_78/0.06)_44%,oklch(0.989_0.004_78/0.24))]" />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,oklch(0.986_0.006_78/0.78))]" />
                  <div className="absolute left-5 top-5 rounded-full border border-border/70 bg-background/82 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Hand-drawn atmosphere
                  </div>
                </div>

                <div className="relative ml-15 inset-x-4 bottom-4 z-10 sm:inset-x-6 sm:bottom-6 lg:right-6 lg:left-auto lg:w-[86%]">
                  <Card className="surface-panel noise-overlay overflow-hidden border-border/75 p-0">
                    <CardContent className="grid gap-6 p-5 sm:p-6">
                      <div className="flex items-center justify-between rounded-[22px] border border-border/80 bg-background/90 px-4 py-3">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                            Workspace preview
                          </p>
                          <p className="mt-1 text-sm font-medium text-foreground">
                            Processing and review in one place
                          </p>
                        </div>
                        <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <FolderKanban className="h-5 w-5" />
                        </span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
                        <div className="surface-muted rounded-[26px] border border-border/75 p-5">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                This week
                              </p>
                              <p className="mt-2 text-4xl font-semibold tracking-[-0.05em] text-foreground">
                                214
                              </p>
                            </div>
                            <span className="rounded-full bg-background/85 px-3 py-1 text-xs font-medium text-muted-foreground">
                              photos indexed
                            </span>
                          </div>
                          <div className="mt-5 grid gap-3 sm:grid-cols-2">
                            <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
                              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                                People found
                              </p>
                              <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-foreground">
                                28
                              </p>
                            </div>
                            <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
                              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                                Review queue
                              </p>
                              <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-foreground">
                                7
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="grid gap-3">
                          {previewPeople.map((person) => (
                            <MediaTile
                              key={person.title}
                              title={person.title}
                              subtitle={person.subtitle}
                              fallbackLabel={person.fallbackLabel}
                              className="p-0"
                            />
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          </section>

          <section className="space-y-8">
            <SectionHeader
              eyebrow="Workflow"
              title="A simple review loop."
            />
            <div className="grid gap-4 lg:grid-cols-3">
              {steps.map((step) => (
                <Card key={step.number} className="surface-panel p-0">
                  <CardContent className="space-y-5 p-6">
                    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      {step.number}
                    </span>
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold tracking-[-0.03em] text-foreground">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-7 text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="space-y-8">
            <SectionHeader
              eyebrow="Core features"
              title="Built for upload, processing, and review."
            />
            <div className="grid gap-4 md:grid-cols-2">
              {features.map((feature) => (
                <Card key={feature.title} className="surface-panel p-0">
                  <CardContent className="space-y-5 p-6">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <feature.icon className="h-5 w-5" />
                    </span>
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold tracking-[-0.03em] text-foreground">
                        {feature.title}
                      </h3>
                      <p className="text-sm leading-7 text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="surface-panel overflow-hidden rounded-[36px] border-border/75">
            <div className="grid gap-8 p-6 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
              <div className="space-y-4">
                <span className="inline-flex rounded-full border border-border/80 bg-background/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Product preview
                </span>
                <h2 className="font-display text-4xl leading-[0.94] tracking-[-0.05em] text-foreground sm:text-5xl">
                  One interface from upload to review.
                </h2>
                <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                  The landing page, auth flow, and dashboard share the same
                  visual system and pace.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-[0.82fr_1.18fr]">
                <div className="surface-muted rounded-[28px] border border-border/75 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Queue state
                  </p>
                  <div className="mt-5 space-y-3">
                    {[
                      "12 files prepared",
                      "1 Drive source ready",
                      "Clustering status visible",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 rounded-2xl border border-border/70 bg-background/82 px-4 py-3 text-sm text-foreground"
                      >
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {previewPeople.map((person) => (
                    <MediaTile
                      key={`${person.title}-preview`}
                      title={person.title}
                      subtitle={person.subtitle}
                      fallbackLabel={person.fallbackLabel}
                    />
                  ))}
                  <Card className="surface-panel p-0 sm:col-span-2">
                    <CardContent className="grid gap-3 p-5 sm:grid-cols-3">
                      {[
                        ["Uploads", "214"],
                        ["Clusters", "28"],
                        ["Ungrouped", "7"],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="rounded-2xl border border-border/75 bg-background/85 px-4 py-4"
                        >
                          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                            {label}
                          </p>
                          <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-foreground">
                            {value}
                          </p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>

          <section className="surface-panel rounded-[36px] border-border/75">
            <div className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <span className="inline-flex rounded-full border border-border/80 bg-background/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Get started
                </span>
                <h2 className="font-display text-4xl leading-[0.94] tracking-[-0.05em] text-foreground sm:text-5xl">
                  Open a cleaner workspace for face-heavy libraries.
                </h2>
                <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                  Keep the existing backend flow, with a front end built for
                  everyday use.
                </p>
              </div>
              <Button asChild size="lg">
                <Link href={primaryHref}>
                  {isLoggedIn ? "Open dashboard" : "Create your account"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </section>
        </main>

        <footer className="border-t border-border/80 pt-6 text-sm text-muted-foreground">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <BrandLockup href="/" compact subtitle="Photo grouping workspace" />
            <CreatorSignature className="sm:justify-end" />
          </div>
        </footer>
      </div>
    </div>
  );
}
