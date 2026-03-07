"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getClusters, type ClusterSummary } from "@/lib/api";
import { Search, Users, Upload, User } from "lucide-react";

function getInitials(label: string | null): string {
  if (!label) return "?";
  return label
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function GalleryPage() {
  const [clusters, setClusters] = useState<ClusterSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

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
    (cluster.label ?? "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-10 w-64" />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (clusters.length === 0) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <div className="mb-4 rounded-full bg-muted p-4">
          <Users className="h-8 w-8 text-muted-foreground" />
        </div>
        <h2 className="mb-2 text-2xl font-semibold">No people found yet</h2>
        <p className="mb-6 text-muted-foreground">
          Upload some photos to get started with face recognition!
        </p>
        <Link href="/dashboard/upload">
          <Button>
            <Upload className="mr-2 h-4 w-4" />
            Upload Photos
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gallery</h1>
          <p className="text-muted-foreground">
            {clusters.length} {clusters.length === 1 ? "person" : "people"} identified
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search people..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredClusters.length === 0 ? (
        <div className="py-12 text-center text-muted-foreground">
          No people found matching &ldquo;{searchQuery}&rdquo;
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredClusters.map((cluster) => (
            <div key={cluster.id}>
              <Link href={`/dashboard/gallery/${cluster.id}`}>
                <Card className="group relative overflow-hidden rounded-xl border-0 p-0 aspect-square bg-zinc-900 transition-all duration-200 hover:ring-2 hover:ring-primary hover:ring-offset-2 hover:ring-offset-background cursor-pointer">
                  {cluster.representative_url ? (
                    <img
                      src={cluster.representative_url}
                      alt={cluster.label ?? "Unknown person"}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-800">
                      {cluster.label ? (
                        <span className="text-2xl font-semibold text-zinc-400 select-none">
                          {getInitials(cluster.label)}
                        </span>
                      ) : (
                        <User className="h-10 w-10 text-zinc-600" />
                      )}
                    </div>
                  )}

                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to bottom, transparent 45%, rgba(0,0,0,0.72) 100%)",
                    }}
                  />

                  {/* Name + count overlay */}
                  <div className="absolute bottom-0 left-0 right-0 px-2.5 pb-2.5 pt-6">
                    <p className="truncate text-sm font-medium leading-tight text-white">
                      {cluster.label ?? "Unknown"}
                    </p>
                    <p className="mt-0.5 text-xs text-white/50">
                      {cluster.face_count}{" "}
                      {cluster.face_count === 1 ? "photo" : "photos"}
                    </p>
                  </div>
                </Card>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
