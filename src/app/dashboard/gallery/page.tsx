"use client";

import { useDeferredValue, useEffect, useState } from "react";
import Link from "next/link";
import { Search, Upload, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { MediaTile } from "@/components/ui/media-tile";
import { SectionHeader } from "@/components/ui/section-header";
import { Skeleton } from "@/components/ui/skeleton";
import { StatCard } from "@/components/ui/stat-card";
import { getClusters, type ClusterSummary } from "@/lib/api";

function getInitials(label: string | null): string {
  if (!label) return "?";
  return label
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function GalleryPage() {
  const [clusters, setClusters] = useState<ClusterSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const deferredQuery = useDeferredValue(searchQuery);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getClusters();
        setClusters(data);
      } catch (error) {
        console.error("Failed to load clusters", error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const filteredClusters = clusters.filter((cluster) =>
    (cluster.label ?? "").toLowerCase().includes(deferredQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-40 rounded-[32px]" />
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-36 rounded-[28px]" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={index} className="aspect-square rounded-[28px]" />
          ))}
        </div>
      </div>
    );
  }

  if (clusters.length === 0) {
    return (
      <EmptyState
        icon={Users}
        title="No people found yet"
        description="Upload a photo batch first, then come back here to browse the people clusters that were created."
        action={
          <Button asChild>
            <Link href="/dashboard/upload">
              <Upload className="h-4 w-4" />
              Upload photos
            </Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="People library"
        title="Browse clusters with a cleaner, search-first review view."
        description="Search by cluster name, scan representative images, and jump into the source-image detail view in one click."
        action={
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <div className="relative min-w-[18rem]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search people..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button asChild>
              <Link href="/dashboard/upload">Add photos</Link>
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={Users}
          label="People found"
          value={clusters.length}
          helper="Named and unnamed clusters in the library"
        />
        <StatCard
          icon={Search}
          label="Visible now"
          value={filteredClusters.length}
          helper={deferredQuery ? `Filtered by "${deferredQuery}"` : "Showing the full cluster list"}
        />
        <StatCard
          icon={Upload}
          label="Next action"
          value="Review"
          helper="Open a cluster card to inspect source images"
        />
      </div>

      {filteredClusters.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No clusters match your search"
          description={`Try a different name or clear "${searchQuery}" to return to the full people library.`}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {filteredClusters.map((cluster) => (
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
      )}
    </div>
  );
}
