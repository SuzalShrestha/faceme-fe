"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  ImageIcon,
  Loader2,
  Pencil,
  Users,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { SectionHeader } from "@/components/ui/section-header";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusBanner } from "@/components/ui/status-banner";
import {
  getClusterDetail,
  renameCluster,
  type ClusterDetail,
} from "@/lib/api";

const SKELETON_ASPECT_RATIOS = [
  "aspect-[4/5]",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-[5/4]",
  "aspect-[4/3]",
  "aspect-[3/5]",
];

export default function ClusterDetailPage() {
  const params = useParams();
  const router = useRouter();
  const clusterId = Number(params?.id);

  const [cluster, setCluster] = useState<ClusterDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [labelName, setLabelName] = useState("");
  const [renamePending, setRenamePending] = useState(false);
  const [renameError, setRenameError] = useState("");

  useEffect(() => {
    if (!clusterId) return;

    getClusterDetail(clusterId)
      .then((data) => {
        setCluster(data);
        setLabelName(data.label || "");
        setError(false);
      })
      .catch((err) => {
        console.error("Failed to load cluster:", err);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [clusterId]);

  const handleRename = async () => {
    const nextLabel = labelName.trim();

    if (!nextLabel) {
      setRenameError("Enter a name before saving the cluster.");
      return;
    }

    setRenamePending(true);
    setRenameError("");

    try {
      await renameCluster(clusterId, nextLabel);
      setCluster((prev) => (prev ? { ...prev, label: nextLabel } : prev));
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to rename cluster:", err);
      setRenameError(
        err instanceof Error ? err.message : "Could not rename this cluster."
      );
    } finally {
      setRenamePending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      void handleRename();
    }

    if (e.key === "Escape") {
      setIsEditing(false);
      setRenameError("");
      setLabelName(cluster?.label || "");
    }
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-72 rounded-[32px]" />
        <div className="columns-1 gap-4 sm:columns-2 xl:columns-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="mb-4 break-inside-avoid">
              <Skeleton
                className={`${SKELETON_ASPECT_RATIOS[index % SKELETON_ASPECT_RATIOS.length]} rounded-[28px]`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !cluster) {
    return (
      <EmptyState
        icon={Users}
        title="Cluster not found"
        description="The requested cluster could not be loaded. Go back to the gallery and choose another person."
        action={
          <Button onClick={() => router.push("/dashboard/gallery")}>
            Back to gallery
          </Button>
        }
      />
    );
  }

  return (
    <div className="space-y-8">
      <Card className="surface-panel overflow-hidden p-0">
        <CardContent className="grid gap-8 p-6 xl:grid-cols-[0.92fr_1.08fr] xl:p-8">
          <div className="space-y-6">
            <Button
              variant="outline"
              onClick={() => router.push("/dashboard/gallery")}
              className="w-fit"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to gallery
            </Button>

            <div className="space-y-4">
              {isEditing ? (
                <div className="space-y-3">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Input
                      value={labelName}
                      onChange={(e) => setLabelName(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Enter a cluster name"
                      autoFocus
                    />
                    <div className="flex gap-2">
                      <Button
                        onClick={() => void handleRename()}
                        disabled={renamePending}
                      >
                        {renamePending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Check className="h-4 w-4" />
                        )}
                        Save
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setIsEditing(false);
                          setRenameError("");
                          setLabelName(cluster.label || "");
                        }}
                      >
                        <X className="h-4 w-4" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                  {renameError ? (
                    <StatusBanner
                      icon={AlertCircle}
                      title={renameError}
                      tone="error"
                    />
                  ) : null}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-2">
                      <span className="inline-flex rounded-full border border-border/80 bg-background/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                        Cluster detail
                      </span>
                      <h2 className="font-display text-4xl leading-[0.94] tracking-[-0.05em] text-foreground sm:text-5xl">
                        {cluster.label || `Person ${cluster.id}`}
                      </h2>
                    </div>
                    <Button variant="outline" onClick={() => setIsEditing(true)}>
                      <Pencil className="h-4 w-4" />
                      Rename
                    </Button>
                  </div>
                  <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                    Review the source images attached to this cluster, update
                    the person label, and keep the library legible for the next
                    pass.
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm text-muted-foreground">
                <ImageIcon className="h-4 w-4 text-primary" />
                {cluster.images.length} {cluster.images.length === 1 ? "photo" : "photos"}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4 text-primary" />
                {cluster.faces.length} {cluster.faces.length === 1 ? "face" : "faces"}
              </span>
            </div>
          </div>

          <div className="surface-muted overflow-hidden rounded-[30px] border border-border/75">
            {cluster.images[0] ? (
              <img
                src={cluster.images[0].asset_url}
                alt={cluster.images[0].original_name}
                className="h-full max-h-[32rem] w-full object-cover"
              />
            ) : (
              <div className="flex min-h-[22rem] items-center justify-center text-muted-foreground">
                <ImageIcon className="h-10 w-10" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <section className="space-y-6">
        <SectionHeader
          eyebrow="Source images"
          title="Every image attached to this person cluster."
          description="Hover cards to inspect filenames while keeping the overall scan fast and readable."
        />

        <div className="columns-1 gap-4 sm:columns-2 xl:columns-3 2xl:columns-4">
          {cluster.images.map((image) => (
            <div
              key={image.id}
              className="content-visibility-auto mb-4 break-inside-avoid"
            >
              <div className="surface-panel group overflow-hidden rounded-[28px] p-0">
                <img
                  src={image.asset_url}
                  alt={image.original_name}
                  className="h-auto w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="border-t border-border/75 px-4 py-3">
                  <p className="truncate text-sm font-medium text-foreground">
                    {image.original_name}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
