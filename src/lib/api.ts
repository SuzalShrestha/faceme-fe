const BASE = "";
const GOOGLE_OAUTH_PATH = "/api/auth/oauth/google";

export class UnauthorizedError extends Error {
  constructor() {
    super("Unauthorized");
    this.name = "UnauthorizedError";
  }
}

async function parseError(res: Response, fallback: string): Promise<Error> {
  const data = await res.json().catch(() => null);
  if (data && typeof data.detail === "string") {
    return new Error(data.detail);
  }
  if (data && typeof data.message === "string") {
    return new Error(data.message);
  }
  return new Error(fallback);
}

async function authFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const res = await fetch(url, {
    ...options,
    credentials: "include",
    headers: {
      ...((options.headers as Record<string, string> | undefined) ?? {}),
    },
  });

  if (res.status === 401) {
    throw new UnauthorizedError();
  }

  return res;
}

// Auth
export interface AuthUser {
  id: number;
  email: string;
  name: string;
}

export function getGoogleOAuthUrl() {
  if (typeof window === "undefined") {
    return `${BASE}${GOOGLE_OAUTH_PATH}`;
  }

  return new URL(`${BASE}${GOOGLE_OAUTH_PATH}`, window.location.origin).toString();
}

export function startGoogleOAuth() {
  if (typeof window === "undefined") {
    throw new Error("Google OAuth flow can only start in the browser");
  }

  window.location.href = getGoogleOAuthUrl();
}

export async function register(
  email: string,
  name: string,
  password: string
): Promise<AuthUser> {
  const res = await fetch(`${BASE}/api/auth/register`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, name, password }),
  });
  if (!res.ok) {
    throw await parseError(res, "Registration failed");
  }
  return res.json();
}

export async function login(email: string, password: string): Promise<AuthUser> {
  const res = await fetch(`${BASE}/api/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    throw await parseError(res, "Invalid email or password");
  }
  return res.json();
}

export async function logout(): Promise<void> {
  await fetch(`${BASE}/api/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
}

export async function getMe(): Promise<AuthUser> {
  const res = await authFetch(`${BASE}/api/auth/me`, {
    cache: "no-store",
  });
  return res.json();
}

// Upload
export interface UploadTarget {
  storage_key: string;
  upload_url: string;
  method: string;
  headers: Record<string, string>;
  original_name: string;
  content_type: string;
  size_bytes: number;
}

export async function initiateUploads(files: File[]): Promise<UploadTarget[]> {
  const res = await authFetch(`${BASE}/api/uploads/initiate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      files: files.map((file) => ({
        name: file.name,
        size: file.size,
        content_type: file.type,
      })),
    }),
  });
  if (!res.ok) {
    throw await parseError(res, "Failed to start upload");
  }
  const data = (await res.json()) as { files: UploadTarget[] };
  return data.files;
}

export async function uploadToTarget(file: File, target: UploadTarget): Promise<void> {
  const headers = new Headers(target.headers);
  if (!headers.has("Content-Type") && file.type) {
    headers.set("Content-Type", file.type);
  }
  const res = await fetch(target.upload_url, {
    method: target.method,
    headers,
    body: file,
  });
  if (!res.ok) {
    throw new Error(`Upload failed for ${file.name}`);
  }
}

export async function completeUploads(targets: UploadTarget[]) {
  const res = await authFetch(`${BASE}/api/uploads/complete`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      files: targets.map((target) => ({
        storage_key: target.storage_key,
        original_name: target.original_name,
        content_type: target.content_type,
        size_bytes: target.size_bytes,
      })),
    }),
  });
  if (!res.ok) {
    throw await parseError(res, "Failed to complete upload");
  }
  return res.json() as Promise<{ image_ids: number[]; count: number }>;
}

export async function importDrive(url: string) {
  const res = await authFetch(`${BASE}/api/import/drive`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });
  if (!res.ok) {
    throw await parseError(res, "Drive import failed");
  }
  return res.json() as Promise<{ image_ids: number[]; count: number }>;
}

export interface LibraryImage {
  id: number;
  storage_key: string;
  original_name: string;
  content_type: string;
  size_bytes: number;
  source: string;
  status: string;
  uploaded_at: string;
  asset_url: string;
}

export async function listImages() {
  const res = await authFetch(`${BASE}/api/images`);
  if (!res.ok) {
    throw await parseError(res, "Failed to load images");
  }
  return res.json() as Promise<LibraryImage[]>;
}

export interface ClusterSummary {
  id: number;
  label: string | null;
  face_count: number;
  representative_url: string | null;
}

export async function getClusters() {
  const res = await authFetch(`${BASE}/api/clusters`);
  if (!res.ok) {
    throw await parseError(res, "Failed to load clusters");
  }
  return res.json() as Promise<ClusterSummary[]>;
}

export interface FaceInfo {
  id: number;
  asset_url: string;
  bbox: number[];
  image_id: number;
  image_name?: string;
}

export interface ImageInfo {
  id: number;
  asset_url: string;
  original_name: string;
}

export interface ClusterDetail {
  id: number;
  label: string | null;
  faces: FaceInfo[];
  images: ImageInfo[];
}

export async function getClusterDetail(clusterId: number) {
  const res = await authFetch(`${BASE}/api/clusters/${clusterId}`);
  if (!res.ok) {
    throw await parseError(res, "Failed to load cluster");
  }
  return res.json() as Promise<ClusterDetail>;
}

export async function renameCluster(clusterId: number, label: string) {
  const res = await authFetch(`${BASE}/api/clusters/${clusterId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ label }),
  });
  if (!res.ok) {
    throw await parseError(res, "Failed to rename cluster");
  }
  return res.json();
}

export async function getUngroupedFaces() {
  const res = await authFetch(`${BASE}/api/ungrouped`);
  if (!res.ok) {
    throw await parseError(res, "Failed to load ungrouped faces");
  }
  return res.json() as Promise<FaceInfo[]>;
}

export interface JobState {
  id: string;
  status: "queued" | "running" | "completed" | "failed";
  progress: number;
  message: string;
  result: Record<string, number>;
  error?: string | null;
}

export async function startPipeline(imageIds?: number[]) {
  const res = await authFetch(`${BASE}/api/pipeline`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ image_ids: imageIds ?? null }),
  });
  if (!res.ok) {
    throw await parseError(res, "Failed to start processing");
  }
  return res.json() as Promise<{ job_id: string }>;
}

export async function getJobStatus(jobId: string) {
  const res = await authFetch(`${BASE}/api/jobs/${jobId}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw await parseError(res, "Failed to load job");
  }
  return res.json() as Promise<JobState>;
}

export async function mergeClusters(sourceId: number, targetId: number) {
  const res = await authFetch(`${BASE}/api/clusters/merge`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source_cluster_id: sourceId,
      target_cluster_id: targetId,
    }),
  });
  if (!res.ok) {
    throw await parseError(res, "Failed to merge clusters");
  }
  return res.json();
}
