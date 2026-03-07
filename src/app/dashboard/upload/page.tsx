"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { DropZone } from "@/components/dropzone";
import {
  completeUploads,
  initiateUploads,
  importDrive,
  getJobStatus,
  startPipeline,
  uploadToTarget,
} from "@/lib/api";
import {
  Upload,
  CloudDownload,
  Sparkles,
  ArrowRight,
  X,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon,
} from "lucide-react";

type Stage = "idle" | "uploading" | "pipeline" | "done" | "error";

/** Set to true when Google Drive import is launched */
const GOOGLE_DRIVE_ENABLED = false;

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export default function UploadPage() {
  const router = useRouter();
  const [files, setFiles] = useState<File[]>([]);
  const [driveUrl, setDriveUrl] = useState("");
  const [stage, setStage] = useState<Stage>("idle");
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const abortRef = useRef(false);

  const handleFiles = (incoming: File[]) => {
    setFiles((prev) => [...prev, ...incoming]);
    setError("");
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const pollJob = useCallback(async (jobId: string) => {
    while (!abortRef.current) {
      const job = await getJobStatus(jobId);
      setProgress(job.progress);
      setStatus(job.message);

      if (job.status === "completed") {
        const r = job.result;
        setStatus(
          `Detected ${r.faces_detected ?? 0} faces in ${r.images_processed ?? 0} images. Found ${r.total_clusters ?? 0} people.`
        );
        setStage("done");
        return;
      }
      if (job.status === "failed") {
        throw new Error(job.message || "Processing failed");
      }
      await sleep(1500);
    }
  }, []);

  const run = async () => {
    if (!files.length && !driveUrl.trim()) {
      setError("Please add images or provide a Google Drive link.");
      return;
    }

    setError("");
    abortRef.current = false;
    const allImageIds: number[] = [];

    try {
      setStage("uploading");
      setProgress(5);
      setStatus("Uploading images...");

      if (files.length) {
        const targets = await initiateUploads(files);
        await Promise.all(
          targets.map((target, index) => uploadToTarget(files[index], target))
        );
        setProgress(35);
        setStatus("Finalizing uploads...");
        const res = await completeUploads(targets);
        allImageIds.push(...res.image_ids);
      }

      if (GOOGLE_DRIVE_ENABLED && driveUrl.trim()) {
        setStatus("Downloading from Google Drive...");
        setProgress(15);
        const res = await importDrive(driveUrl.trim());
        allImageIds.push(...res.image_ids);
      }

      setStage("pipeline");
      setProgress(20);
      setStatus("Starting face detection and clustering...");
      const { job_id } = await startPipeline(allImageIds);
      await pollJob(job_id);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStage("error");
      setProgress(0);
    }
  };

  const busy = stage === "uploading" || stage === "pipeline";

  const reset = () => {
    abortRef.current = true;
    setFiles([]);
    setDriveUrl("");
    setStage("idle");
    setProgress(0);
    setStatus("");
    setError("");
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Upload Photos</h1>
        <p className="text-muted-foreground">
          Add your photos and let AI detect and group faces automatically.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Upload card */}
        <Card className="flex flex-col border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Upload className="h-5 w-5 text-primary" />
              From Device
            </CardTitle>
            <CardDescription>
              Drag and drop images or select from your computer
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <DropZone onFiles={handleFiles} disabled={busy} />
            
            {files.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="font-medium">
                    {files.length} file{files.length > 1 ? "s" : ""} selected
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setFiles([])}
                    className="h-7 text-xs text-muted-foreground hover:text-destructive"
                  >
                    Clear all
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 max-h-[150px] overflow-y-auto pr-2">
                  {files.map((f, i) => (
                    <div
                      key={i}
                      className="group relative inline-flex items-center gap-1.5 rounded-lg bg-secondary/50 px-2.5 py-1 text-xs font-medium border border-border/50"
                    >
                      <ImageIcon className="h-3 w-3 opacity-70" />
                      <span className="truncate max-w-[150px]">
                        {f.name}
                      </span>
                      <button
                        onClick={() => removeFile(i)}
                        className="ml-1 text-muted-foreground hover:text-destructive transition-colors"
                        disabled={busy}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Google Drive card */}
        <Card className="flex flex-col border-border/50 bg-card/50 backdrop-blur-sm relative overflow-hidden">
          {!GOOGLE_DRIVE_ENABLED && (
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                Coming soon
              </span>
            </div>
          )}
          <CardHeader>
            <CardTitle className={`flex items-center gap-2 text-lg ${!GOOGLE_DRIVE_ENABLED ? "pr-24" : ""}`}>
              <CloudDownload className="h-5 w-5 text-primary" />
              From Google Drive
            </CardTitle>
            <CardDescription>
              Import images directly from a shared folder
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className={GOOGLE_DRIVE_ENABLED ? "space-y-2" : "space-y-2 opacity-60 pointer-events-none"}>
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Folder Link
              </label>
              <Input
                placeholder="https://drive.google.com/drive/folders/..."
                value={GOOGLE_DRIVE_ENABLED ? driveUrl : ""}
                onChange={GOOGLE_DRIVE_ENABLED ? (e) => setDriveUrl(e.target.value) : undefined}
                disabled={busy || !GOOGLE_DRIVE_ENABLED}
                className="bg-background/50 border-border/50"
              />
              <p className="text-xs text-muted-foreground">
                Make sure the folder is shared with &ldquo;Anyone with the link&rdquo;.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Process Section */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
         <CardContent className="pt-6 space-y-6">
            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="flex items-center gap-3 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"
              >
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                {error}
              </motion.div>
            )}

            {/* Progress Bar */}
            {(busy || stage === "done") && (
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                   <span className="text-muted-foreground">{status}</span>
                   <span className="font-medium">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}

            {/* Success Message */}
            {stage === "done" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 text-sm text-emerald-400"
              >
                <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                <span>{status}</span>
              </motion.div>
            )}

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-2">
              {stage === "done" ? (
                <>
                  <Button
                    variant="outline"
                    onClick={reset}
                    className="border-border/50"
                  >
                    Upload More
                  </Button>
                  <Button
                    onClick={() => router.push("/dashboard/gallery")}
                    className="gap-2 glow-cyan-sm"
                  >
                    View Results
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </>
              ) : stage === "error" ? (
                <Button
                  variant="outline"
                  onClick={reset}
                  className="border-border/50"
                >
                  Try Again
                </Button>
              ) : (
                <Button
                  size="lg"
                  onClick={run}
                  disabled={busy || (!files.length && !driveUrl)}
                  className="gap-2 glow-cyan-sm font-semibold w-full sm:w-auto"
                >
                  {busy ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Start Processing
                    </>
                  )}
                </Button>
              )}
            </div>
         </CardContent>
      </Card>
    </div>
  );
}
