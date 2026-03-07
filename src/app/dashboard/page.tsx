"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Users, 
  ScanFace, 
  Image as ImageIcon, 
  ArrowRight, 
  Upload, 
  Loader2 
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  getClusters, 
  getUngroupedFaces, 
  listImages, 
  ClusterSummary 
} from "@/lib/api";

export default function DashboardPage() {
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

        // Get first 5 clusters
        setRecentClusters(clusters.slice(0, 5));
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  if (loading) {
    return (
      <div className="flex h-[50vh] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <p className="text-muted-foreground">
          Welcome back. Here&apos;s what&apos;s happening with your photos.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        <motion.div variants={item}>
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total People
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalPeople}</div>
              <p className="text-xs text-muted-foreground">
                Identified clusters
              </p>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={item}>
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Faces to Review
              </CardTitle>
              <ScanFace className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.facesToReview}</div>
              <p className="text-xs text-muted-foreground">
                Ungrouped faces
              </p>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div variants={item}>
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Photos
              </CardTitle>
              <ImageIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalPhotos}</div>
              <p className="text-xs text-muted-foreground">
                Uploaded images
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent People Section */}
      <motion.div variants={item} className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">Recent People</h2>
          <Link href="/dashboard/gallery" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        
        {recentClusters.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {recentClusters.map((cluster) => (
              <Link key={cluster.id} href={`/dashboard/gallery/${cluster.id}`}>
                <Card className="overflow-hidden border-border/50 bg-card/50 hover:bg-card/80 transition-colors cursor-pointer h-full">
                  <div className="aspect-square relative bg-muted">
                    {cluster.representative_url ? (
                      <img 
                        src={cluster.representative_url}
                        alt={cluster.label ?? "Unknown person"}
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <div className="flex items-center justify-center w-full h-full text-muted-foreground">
                        <Users className="h-8 w-8 opacity-50" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-3">
                    <p className="font-medium truncate">{cluster.label}</p>
                    <p className="text-xs text-muted-foreground">{cluster.face_count} photos</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="border-dashed border-border/50 bg-card/30">
            <CardContent className="flex flex-col items-center justify-center py-10 text-center">
              <Users className="h-10 w-10 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-semibold">No people found yet</h3>
              <p className="text-muted-foreground text-sm max-w-sm mt-2 mb-6">
                Upload some photos to start detecting and grouping faces automatically.
              </p>
              <Link href="/dashboard/upload">
                <Button>
                  Upload Photos
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </motion.div>

      {/* Quick Upload Card */}
      <motion.div variants={item}>
        <Card className="border-border/50 bg-gradient-to-br from-card/50 to-primary/5 backdrop-blur-sm overflow-hidden relative">
          <div className="absolute right-0 top-0 p-32 bg-primary/5 blur-3xl rounded-full -mr-16 -mt-16 pointer-events-none" />
          
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-primary" />
              Quick Upload
            </CardTitle>
            <CardDescription>
              Add more photos to your library to improve face recognition accuracy.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/upload">
              <Button className="w-full sm:w-auto gap-2 glow-cyan-sm">
                <Upload className="h-4 w-4" />
                Go to Upload Page
              </Button>
            </Link>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
