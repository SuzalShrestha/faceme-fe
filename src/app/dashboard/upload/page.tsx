"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  CloudDownload,
  FolderInput,
  ImageIcon,
  Loader2,
  Sparkles,
  Upload,
  X,
} from "lucide-react";

import { DropZone } from "@/components/dropzone";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { SectionHeader } from "@/components/ui/section-header";
import { StatusBanner } from "@/components/ui/status-banner";
import {
  completeUploads,
  getJobStatus,
  importDrive,
  initiateUploads,
  startPipeline,
  uploadToTarget,
} from "@/lib/api";

type Stage = "idle" | "uploading" | "pipeline" | "done" | "error";

const workflowSteps = [
  {
    step: "01",
    title: "Choose sources",
    description: "Add files from your device or queue a shared Drive link.",
  },
  {
    step: "02",
    title: "Process in the background",
    description: "The page keeps upload and clustering status visible as the job runs.",
  },
  {
    step: "03",
    title: "Move into review",
    description: "Open the gallery when the pipeline is done and start naming clusters.",
  },
];

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function formatFileSize(size: number) {
  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(0)} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

export default function UploadPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [driveUrl, setDriveUrl] = useState("");
  const [stage, setStage] = useState<Stage>("idle");
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Ready to prepare a new batch.");
  const [error, setError] = useState("");
  const abortRef = useRef(false);

  const handleFiles = (incoming: File[]) => {
    setFiles((prev) => [...prev, ...incoming]);
    setError("");
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, currentIndex) => currentIndex !== index));
  };

  const pollJob = useCallback(async (jobId: string) => {
    while (!abortRef.current) {
      const job = await getJobStatus(jobId);
      setProgress(job.progress);
      setStatus(job.message);

      if (job.status === "completed") {
        const result = job.result;
        setStatus(
          `Detected ${result.faces_detected ?? 0} faces in ${result.images_processed ?? 0} images and grouped them into ${result.total_clusters ?? 0} people.`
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
      setError("Add at least one file or provide a Google Drive link.");
      return;
    }

    setError("");
    abortRef.current = false;
    const imageIds: number[] = [];

    try {
      setStage("uploading");
      setProgress(5);
      setStatus("Preparing upload targets...");

      if (files.length) {
        const targets = await initiateUploads(files);
        setStatus("Uploading selected files...");
        await Promise.all(
          targets.map((target, index) => uploadToTarget(files[index], target))
        );
        setProgress(36);
        setStatus("Finalizing uploaded files...");
        const uploadResult = await completeUploads(targets);
        imageIds.push(...uploadResult.image_ids);
      }

      if (driveUrl.trim()) {
        setStatus("Importing from Google Drive...");
        setProgress(Math.max(progress, 20));
        const driveResult = await importDrive(driveUrl.trim());
        imageIds.push(...driveResult.image_ids);
      }

      setStage("pipeline");
      setProgress(28);
      setStatus("Starting face detection and clustering...");
      const { job_id } = await startPipeline(imageIds);
      await pollJob(job_id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStage("error");
      setProgress(0);
      setStatus("The batch could not be completed.");
    }
  };

  const reset = () => {
    abortRef.current = true;
    setFiles([]);
    setDriveUrl("");
    setStage("idle");
    setProgress(0);
    setStatus("Ready to prepare a new batch.");
    setError("");
  };

  const busy = stage === "uploading" || stage === "pipeline";
  const canStart = !busy && (files.length > 0 || driveUrl.trim().length > 0);
  const queuedSources = files.length + (driveUrl.trim() ? 1 : 0);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Upload workspace"
        title="Prepare a batch and keep the processing story visible."
        description="Device uploads and Drive imports now live alongside a clearer queue, more readable progress, and a cleaner handoff into review."
        action={
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-secondary px-3 py-2 text-sm text-muted-foreground">
              JPG, PNG, WebP
            </span>
            <span className="rounded-full bg-secondary px-3 py-2 text-sm text-muted-foreground">
              Drive link supported
            </span>
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {workflowSteps.map((item) => (
          <Card key={item.step} className="surface-panel p-0">
            <CardContent className="space-y-4 p-5">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                {item.step}
              </span>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold tracking-[-0.03em] text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.04fr_0.96fr]">
        <div className="space-y-6">
          <Card className="surface-panel p-0">
            <CardHeader className="space-y-2 border-b border-border/75 px-6 py-5">
              <CardTitle className="flex items-center gap-2 text-xl tracking-[-0.03em]">
                <Upload className="h-5 w-5 text-primary" />
                Upload from device
              </CardTitle>
              <p className="text-sm leading-7 text-muted-foreground">
                Add one file or an entire batch. The queue on the right updates
                immediately.
              </p>
            </CardHeader>
            <CardContent className="p-6">
              <DropZone onFiles={handleFiles} disabled={busy} />
            </CardContent>
          </Card>

          <Card className="surface-panel p-0">
            <CardHeader className="space-y-2 border-b border-border/75 px-6 py-5">
              <CardTitle className="flex items-center gap-2 text-xl tracking-[-0.03em]">
                <CloudDownload className="h-5 w-5 text-primary" />
                Import from Google Drive
              </CardTitle>
              <p className="text-sm leading-7 text-muted-foreground">
                Paste a shared file or folder link. It will join the same batch
                and processing flow.
              </p>
            </CardHeader>
            <CardContent className="space-y-3 p-6">
              <label className="text-sm font-medium text-foreground" htmlFor="drive-url">
                Shared Drive URL
              </label>
              <Input
                id="drive-url"
                placeholder="https://drive.google.com/drive/folders/..."
                value={driveUrl}
                onChange={(e) => setDriveUrl(e.target.value)}
                disabled={busy}
              />
              <p className="text-sm leading-7 text-muted-foreground">
                Make sure the link is shared with &ldquo;Anyone with the
                link&rdquo; so the backend can fetch it.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="surface-panel p-0">
            <CardHeader className="flex flex-row items-center justify-between gap-4 border-b border-border/75 px-6 py-5">
              <div className="space-y-2">
                <CardTitle className="flex items-center gap-2 text-xl tracking-[-0.03em]">
                  <FolderInput className="h-5 w-5 text-primary" />
                  Batch queue
                </CardTitle>
                <p className="text-sm leading-7 text-muted-foreground">
                  Review everything that will be included before you start the
                  pipeline.
                </p>
              </div>
              <span className="rounded-full bg-secondary px-3 py-2 text-sm text-muted-foreground">
                {queuedSources} source{queuedSources === 1 ? "" : "s"}
              </span>
            </CardHeader>

            <CardContent className="space-y-5 p-6">
              {files.length > 0 ? (
                <div className="space-y-3">
                  {files.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-border/75 bg-background/82 px-4 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <ImageIcon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {file.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="rounded-full p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground disabled:opacity-40"
                        disabled={busy}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-[24px] border border-dashed border-border/80 bg-secondary/45 px-5 py-10 text-center">
                  <p className="text-lg font-semibold tracking-[-0.03em] text-foreground">
                    No local files selected yet
                  </p>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    Drop images into the device panel or add a Drive source to
                    build the next batch.
                  </p>
                </div>
              )}

              {driveUrl.trim() ? (
                <div className="rounded-[24px] border border-border/75 bg-background/82 px-4 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Drive source
                  </p>
                  <p className="mt-2 break-all text-sm text-foreground">{driveUrl}</p>
                </div>
              ) : null}
            </CardContent>
          </Card>

          <Card className="surface-panel p-0">
            <CardHeader className="space-y-2 border-b border-border/75 px-6 py-5">
              <CardTitle className="flex items-center gap-2 text-xl tracking-[-0.03em]">
                <Sparkles className="h-5 w-5 text-primary" />
                Processing status
              </CardTitle>
              <p className="text-sm leading-7 text-muted-foreground">
                Keep an eye on progress here, then jump directly to the gallery
                when the job is done.
              </p>
            </CardHeader>

            <CardContent className="space-y-5 p-6">
              {error ? (
                <StatusBanner
                  icon={AlertCircle}
                  title={error}
                  tone="error"
                />
              ) : stage === "done" ? (
                <StatusBanner
                  icon={CheckCircle2}
                  title="Batch complete"
                  description={status}
                  tone="success"
                />
              ) : (
                <StatusBanner
                  icon={busy ? Loader2 : Sparkles}
                  title={busy ? "Processing in progress" : "Ready to start"}
                  description={status}
                  tone="neutral"
                  className={busy ? "[&_svg]:animate-spin" : ""}
                />
              )}

              {(busy || stage === "done") && (
                <div className="space-y-3 rounded-[24px] border border-border/75 bg-background/82 px-4 py-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{status}</span>
                    <span className="font-semibold text-foreground">{progress}%</span>
                  </div>
                  <Progress value={progress} />
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                {stage === "done" ? (
                  <>
                    <Button variant="outline" onClick={reset}>
                      Prepare another batch
                    </Button>
                    <Button asChild>
                      <Link href="/dashboard/gallery">Open gallery</Link>
                    </Button>
                  </>
                ) : stage === "error" ? (
                  <Button variant="outline" onClick={reset}>
                    Reset batch
                  </Button>
                ) : (
                  <Button onClick={run} disabled={!canStart} size="lg">
                    {busy ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Start processing
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
