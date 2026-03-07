"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ImageIcon,
  ScanFace,
  Upload,
  Users,
} from "lucide-react";

import { useAuth } from "@/lib/auth-context";
import {
  ClusterSummary,
  getClusters,
  getUngroupedFaces,
  listImages,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { MediaTile } from "@/components/ui/media-tile";
import { SectionHeader } from "@/components/ui/section-header";
import { Skeleton } from "@/components/ui/skeleton";
import { StatCard } from "@/components/ui/stat-card";

function getInitials(label: string | null): string {
  if (!label) return "?";
  return label
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalPeople: 0,
    facesToReview: 0,
    totalPhotos: 0,
  });
  const [recentClusters, setRecentClusters] = useState<ClusterSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [clusters, ungrouped, images] = await Promise.all([
          getClusters(),
          getUngroupedFaces(),
          listImages(),
        ]);

        setStats({
          totalPeople: clusters.length,
          facesToReview: ungrouped.length,
          totalPhotos: images.length,
        });
        setRecentClusters(clusters.slice(0, 4));
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-64 rounded-[32px]" />
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-36 rounded-[28px]" />
          ))}
        </div>
        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <Skeleton className="h-[26rem] rounded-[32px]" />
          <Skeleton className="h-[26rem] rounded-[32px]" />
        </div>
      </div>
    );
  }

  const firstName = user?.name?.split(" ")[0] || "there";

  return (
    <div className="space-y-8">
      <Card className="surface-panel noise-overlay overflow-hidden p-0">
        <CardContent className="grid gap-6 p-6 lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
          <div className="space-y-5">
            <span className="inline-flex rounded-full border border-border/80 bg-background/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Overview
            </span>
            <div className="space-y-3">
              <h2 className="font-display text-4xl leading-[0.95] tracking-[-0.05em] text-foreground sm:text-5xl">
                Welcome back, {firstName}.
              </h2>
              <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                Upload a batch, follow processing, and review recent people.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/dashboard/upload">
                  Upload photos
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/dashboard/gallery">Browse gallery</Link>
              </Button>
            </div>
          </div>

          <div className="surface-muted rounded-[28px] border border-border/75 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Pending review
            </p>
            <div className="mt-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-4xl font-semibold tracking-[-0.05em] text-foreground">
                  {stats.facesToReview}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  faces not yet grouped
                </p>
              </div>
              <span className="rounded-full bg-background/85 px-3 py-1 text-xs font-medium text-muted-foreground">
                live
              </span>
            </div>
            <div className="mt-5 grid gap-2">
              <div className="flex items-center justify-between rounded-2xl border border-border/75 bg-background/82 px-4 py-3 text-sm">
                <span className="text-muted-foreground">People</span>
                <span className="font-semibold text-foreground">{stats.totalPeople}</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-border/75 bg-background/82 px-4 py-3 text-sm">
                <span className="text-muted-foreground">Photos</span>
                <span className="font-semibold text-foreground">{stats.totalPhotos}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={Users} label="People" value={stats.totalPeople} />
        <StatCard icon={ScanFace} label="To review" value={stats.facesToReview} />
        <StatCard icon={ImageIcon} label="Photos" value={stats.totalPhotos} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="space-y-5">
          <SectionHeader
            eyebrow="Recent people"
            title="Recent clusters"
            action={
              <Button asChild variant="outline">
                <Link href="/dashboard/gallery">View all people</Link>
              </Button>
            }
          />

          {recentClusters.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {recentClusters.map((cluster) => (
                <MediaTile
                  key={cluster.id}
                  href={`/dashboard/gallery/${cluster.id}`}
                  title={cluster.label ?? "Unknown"}
                  subtitle={`${cluster.face_count} ${cluster.face_count === 1 ? "photo" : "photos"}`}
                  imageUrl={cluster.representative_url}
                  fallbackLabel={getInitials(cluster.label)}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Users}
              title="No people found yet"
              description="Upload a batch to start building clusters."
              action={
                <Button asChild>
                  <Link href="/dashboard/upload">
                    <Upload className="h-4 w-4" />
                    Upload photos
                  </Link>
                </Button>
              }
            />
          )}
        </section>

        <div className="space-y-4">
          <Card className="surface-panel p-0">
            <CardContent className="space-y-5 p-6">
              <div className="space-y-1.5">
                <p className="text-lg font-semibold tracking-[-0.03em] text-foreground">
                  Next
                </p>
                <p className="text-sm leading-6 text-muted-foreground">
                  Start a new upload or return to the gallery.
                </p>
              </div>

              <div className="grid gap-3">
                {[
                  `${stats.totalPhotos} photos stored`,
                  `${stats.totalPeople} people available`,
                  `${stats.facesToReview} faces pending review`,
                ].map((line) => (
                  <div
                    key={line}
                    className="rounded-2xl border border-border/75 bg-background/82 px-4 py-3 text-sm text-foreground"
                  >
                    {line}
                  </div>
                ))}
              </div>
              <div className="grid gap-3">
                <Button asChild className="justify-between">
                  <Link href="/dashboard/upload">
                    Add another batch
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="justify-between">
                  <Link href="/dashboard/gallery">
                    Open people gallery
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
