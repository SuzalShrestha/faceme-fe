"use client";

import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";
import { Upload, ImagePlus } from "lucide-react";

interface DropZoneProps {
  onFiles: (files: File[]) => void;
  disabled?: boolean;
}

const ACCEPTED = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/jpg",
]);

export function DropZone({ onFiles, disabled }: DropZoneProps) {
  const [dragging, setDragging] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      if (disabled) return;
      const files = Array.from(e.dataTransfer.files).filter((f) =>
        ACCEPTED.has(f.type)
      );
      if (files.length) onFiles(files);
    },
    [onFiles, disabled]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      const files = Array.from(e.target.files || []);
      if (files.length) onFiles(files);
      e.target.value = "";
    },
    [onFiles, disabled]
  );

  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 text-center transition-all duration-200",
        dragging
          ? "border-primary bg-primary/5 scale-[1.01]"
          : "border-border/50 hover:border-primary/40 hover:bg-primary/[0.02]",
        disabled && "pointer-events-none opacity-50"
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
        {dragging ? (
          <Upload className="h-6 w-6 text-primary animate-bounce" />
        ) : (
          <ImagePlus className="h-6 w-6 text-primary" />
        )}
      </div>
      <p className="text-sm font-medium">
        {dragging
          ? "Drop your images here"
          : "Drag & drop images, or click to browse"}
      </p>
      <p className="mt-1.5 text-xs text-muted-foreground">
        JPG, PNG, WebP — up to 20 MB each
      </p>
      <input
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleChange}
        disabled={disabled}
      />
    </label>
  );
}
