"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Pencil,
  Check,
  X,
  ImageIcon,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  getClusterDetail,
  renameCluster,
  type ClusterDetail,
} from "@/lib/api";

const STATIC_BASE = "http://localhost:8000/static";

// Varying aspect ratios for a realistic masonry skeleton
const SKELETON_ASPECT_RATIOS = [
  "aspect-[3/4]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-[2/3]",
  "aspect-[3/4]",
  "aspect-[5/4]",
  "aspect-square",
  "aspect-[3/5]",
  "aspect-[4/3]",
  "aspect-[3/4]",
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

  useEffect(() => {
    if (!clusterId) return;
    setLoading(true);
    setError(false);
    getClusterDetail(clusterId)
      .then((data) => {
        setCluster(data);
        setLabelName(data.label || "");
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
    if (!labelName.trim()) return;
    try {
      await renameCluster(clusterId, labelName.trim());
      setCluster((prev) => (prev ? { ...prev, label: labelName.trim() } : prev));
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to rename cluster:", err);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleRename();
    if (e.key === "Escape") {
      setIsEditing(false);
      setLabelName(cluster?.label || "");
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 p-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-10 w-10 rounded-md" />
          <Skeleton className="h-10 w-64 rounded-md" />
        </div>
        <div className="columns-2 gap-3 sm:columns-3 md:columns-4 lg:columns-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="mb-3 break-inside-avoid">
              <Skeleton className={`${SKELETON_ASPECT_RATIOS[i % SKELETON_ASPECT_RATIOS.length]} w-full rounded-xl`} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !cluster) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-semibold text-muted-foreground">
          Cluster not found
        </h2>
        <Button onClick={() => router.push("/dashboard/gallery")}>
          Back to Gallery
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-8 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      >
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => router.push("/dashboard/gallery")}
            className="shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>

          <div className="flex items-center gap-3">
            {isEditing ? (
              <div className="flex items-center gap-2">
                <Input
                  value={labelName}
                  onChange={(e) => setLabelName(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="h-9 w-64"
                  autoFocus
                  placeholder="Enter name..."
                />
                <Button size="icon" className="h-9 w-9" onClick={handleRename}>
                  <Check className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-9 w-9"
                  onClick={() => {
                    setIsEditing(false);
                    setLabelName(cluster.label || "");
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight">
                  {cluster.label || `Person ${cluster.id}`}
                </h1>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 text-muted-foreground hover:text-foreground"
                  onClick={() => setIsEditing(true)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="px-3 py-1 text-sm">
            <ImageIcon className="mr-2 h-4 w-4" />
            {cluster.images.length} Photos
          </Badge>
          <Badge variant="outline" className="px-3 py-1 text-sm">
            <Users className="mr-2 h-4 w-4" />
            {cluster.faces.length} Faces
          </Badge>
        </div>
      </motion.div>

      {/* Source Images Grid — CSS masonry via columns */}
      <motion.div
        layout
        className="columns-2 gap-3 sm:columns-3 md:columns-4 lg:columns-5 space-y-0"
      >
        <AnimatePresence>
          {cluster.images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.04 }}
              className="mb-3 break-inside-avoid"
            >
              <div className="group relative overflow-hidden rounded-lg">
                <img
                  src={`${STATIC_BASE}/uploads/${image.filename}`}
                  alt={image.original_name}
                  className="w-full h-auto block"
                  loading="lazy"
                />
                {/* Filename overlay on hover */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-2 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <p className="truncate text-xs text-white/90">
                    {image.original_name}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
