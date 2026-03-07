"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CloudUpload,
  FolderKanban,
  ImageIcon,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { BrandLockup } from "@/components/brand/brand-lockup";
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
      "Upload original photos and let the processing pipeline extract crops and embeddings without changing your files.",
  },
  {
    icon: Users,
    title: "People-first review",
    description:
      "Browse clusters by person, inspect source images, and quickly rename the groups that matter.",
  },
  {
    icon: CloudUpload,
    title: "Flexible ingest",
    description:
      "Start with direct uploads today and keep Drive import within the same review workflow when needed.",
  },
  {
    icon: ShieldCheck,
    title: "Session-based access",
    description:
      "Authenticated asset access and server-side sessions keep the review workspace focused and private.",
  },
];

const steps = [
  {
    number: "01",
    title: "Bring in a batch",
    description:
      "Select images from your device or add a shared Drive link to queue an import.",
  },
  {
    number: "02",
    title: "Process in the background",
    description:
      "Track upload progress, face detection, and clustering from one clean status surface.",
  },
  {
    number: "03",
    title: "Review by person",
    description:
      "Open each cluster, rename it, and scan the source images without digging through folders.",
  },
];

const proofPoints = [
  "Cookie-based auth",
  "Persistent background jobs",
  "Local or Azure storage",
];

const previewPeople = [
  { title: "Priya Rana", subtitle: "18 source images", fallbackLabel: "PR" },
  { title: "Aarav Shah", subtitle: "11 source images", fallbackLabel: "AS" },
  { title: "Team dinner", subtitle: "Ungrouped review", fallbackLabel: "TD" },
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
          <section className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="space-y-8"
            >
              <div className="space-y-5">
                <span className="inline-flex rounded-full border border-border/80 bg-background/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Calm tooling for face-heavy photo libraries
                </span>
                <div className="space-y-4">
                  <h1 className="font-display max-w-4xl text-5xl leading-[0.92] tracking-[-0.06em] text-foreground sm:text-6xl lg:text-7xl">
                    Review every person in your library without the folder mess.
                  </h1>
                  <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                    FaceMe turns a raw batch of photos into a clean people-review
                    workspace. Upload, process, and browse clusters in one
                    polished flow.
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
                    {isLoggedIn ? "Browse gallery" : "View sign in"}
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
            >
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
            </motion.div>
          </section>

          <section className="grid gap-4 rounded-[32px] border border-border/80 bg-background/70 p-5 shadow-soft sm:grid-cols-3 sm:p-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Designed for review
              </p>
              <p className="text-sm leading-7 text-muted-foreground">
                A calmer interface for event archives, team libraries, and any
                photo set where people are the main organizing principle.
              </p>
            </div>
            <div className="rounded-[24px] border border-border/80 bg-card/80 p-5">
              <p className="text-3xl font-semibold tracking-[-0.04em] text-foreground">
                3
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                focused workflow stages from ingest to review
              </p>
            </div>
            <div className="rounded-[24px] border border-border/80 bg-card/80 p-5">
              <p className="text-3xl font-semibold tracking-[-0.04em] text-foreground">
                1
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                consistent workspace for uploads, clusters, and source images
              </p>
            </div>
          </section>

          <section className="space-y-8">
            <SectionHeader
              eyebrow="Workflow"
              title="A product story built around one clear review loop."
              description="The experience stays intentionally simple: bring in a batch, let the backend process it, then review people instead of raw directories."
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
              eyebrow="Why it feels better"
              title="Professional by design, not overloaded by default."
              description="Every surface is tuned to help you move from raw uploads to readable clusters with less scanning, less friction, and better visual hierarchy."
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
                  See the same visual system from first click to final review.
                </h2>
                <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                  The landing pages, auth flow, and dashboard all now share the
                  same light-first language: editorial typography, quiet
                  surfaces, and clearer spacing around the work itself.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm text-muted-foreground">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Refined light system
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm text-muted-foreground">
                    <ImageIcon className="h-4 w-4 text-primary" />
                    Gallery-first browsing
                  </span>
                </div>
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
                  Ready when you are
                </span>
                <h2 className="font-display text-4xl leading-[0.94] tracking-[-0.05em] text-foreground sm:text-5xl">
                  Turn a loose photo archive into a people workspace.
                </h2>
                <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                  Keep the existing backend flow, but give the front end the
                  polish and clarity it needs for real everyday use.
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
            <p>Built for clean upload, processing, and people review workflows.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
