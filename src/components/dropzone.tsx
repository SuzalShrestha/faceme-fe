"use client";

import { useCallback, useState } from "react";
import { ImagePlus, UploadCloud } from "lucide-react";

import { cn } from "@/lib/utils";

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
      const files = Array.from(e.dataTransfer.files).filter((file) =>
        ACCEPTED.has(file.type)
      );
      if (files.length) onFiles(files);
    },
    [disabled, onFiles]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      const files = Array.from(e.target.files || []);
      if (files.length) onFiles(files);
      e.target.value = "";
    },
    [disabled, onFiles]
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
        "surface-muted flex cursor-pointer flex-col items-center justify-center rounded-[28px] border border-dashed border-border/80 px-6 py-10 text-center transition duration-200",
        dragging && "border-primary bg-primary/8 shadow-[0_24px_48px_-32px_oklch(0.54_0.08_199/0.5)]",
        disabled && "pointer-events-none opacity-55"
      )}
    >
      <span className="flex size-14 items-center justify-center rounded-[20px] bg-primary/10 text-primary">
        {dragging ? (
          <UploadCloud className="h-6 w-6" />
        ) : (
          <ImagePlus className="h-6 w-6" />
        )}
      </span>
      <div className="mt-5 space-y-2">
        <p className="text-lg font-semibold tracking-[-0.03em] text-foreground">
          {dragging ? "Drop images to add them" : "Drag images here or click to browse"}
        </p>
        <p className="max-w-md text-sm leading-7 text-muted-foreground">
          JPG, PNG, and WebP are supported, with files up to 20 MB each.
        </p>
      </div>
      <span className="mt-6 rounded-full border border-border/80 bg-background/85 px-4 py-2 text-sm font-medium text-foreground">
        Select files
      </span>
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
