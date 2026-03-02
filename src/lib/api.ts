const BASE = "";
const BACKEND_DIRECT = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function getAuthHeaders(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("faceme_token");
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}

async function authFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const headers = {
    ...getAuthHeaders(),
    ...((options.headers as Record<string, string>) || {}),
  };
  const fullUrl = url.startsWith("http") ? url : `${BACKEND_DIRECT}${url}`;
  const res = await fetch(fullUrl, { ...options, headers });
  if (res.status === 401) {
    if (typeof window !== "undefined") {
      localStorage.removeItem("faceme_token");
      localStorage.removeItem("faceme_user");
      window.location.href = "/signin";
    }
    throw new Error("Unauthorized");
  }
  return res;
}

// Auth
export interface AuthUser {
  id: number;
  email: string;
  name: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export async function register(email: string, name: string, password: string): Promise<AuthUser> {
  const res = await fetch(`${BASE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, name, password }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({ detail: "Registration failed" }));
    throw new Error(data.detail || "Registration failed");
  }
  return res.json();
}

export async function login(email: string, password: string): Promise<TokenResponse> {
  const res = await fetch(`${BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({ detail: "Login failed" }));
    throw new Error(data.detail || "Invalid email or password");
  }
  return res.json();
}

export async function getMe(): Promise<AuthUser> {
  const res = await authFetch(`${BASE}/api/auth/me`);
  if (!res.ok) throw new Error("Not authenticated");
  return res.json();
}

// Upload
export async function uploadImages(files: File[]) {
  const form = new FormData();
  files.forEach((f) => form.append("files", f));
  const res = await fetch(`${BACKEND_DIRECT}/api/upload`, {
    method: "POST",
    body: form,
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<{ image_ids: number[]; count: number }>;
}

export async function importDrive(url: string) {
  const res = await authFetch(`${BASE}/api/import/drive`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify({ url }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<{ image_ids: number[]; count: number }>;
}

export async function listImages() {
  const res = await authFetch(`${BASE}/api/images`);
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<
    {
      id: number;
      filename: string;
      original_name: string;
      source: string;
      uploaded_at: string;
      processed: boolean;
    }[]
  >;
}

export async function processFaces(imageIds?: number[]) {
  const res = await authFetch(`${BASE}/api/process`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify({ image_ids: imageIds ?? null }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<{
    images_processed: number;
    faces_detected: number;
  }>;
}

export async function clusterFaces() {
  const res = await authFetch(`${BASE}/api/cluster`, {
    method: "POST",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<{
    total_clusters: number;
    clustered_faces: number;
    ungrouped_faces: number;
  }>;
}

export interface ClusterSummary {
  id: number;
  label: string;
  face_count: number;
  representative_crop: string | null;
}

export async function getClusters() {
  const res = await authFetch(`${BASE}/api/clusters`);
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<ClusterSummary[]>;
}

export interface FaceInfo {
  id: number;
  crop_path: string;
  bbox: number[];
  image_id: number;
  image_filename?: string;
}

export interface ImageInfo {
  id: number;
  filename: string;
  original_name: string;
}

export interface ClusterDetail {
  id: number;
  label: string;
  faces: FaceInfo[];
  images: ImageInfo[];
}

export async function getClusterDetail(clusterId: number) {
  const res = await authFetch(`${BASE}/api/clusters/${clusterId}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<ClusterDetail>;
}

export async function renameCluster(clusterId: number, label: string) {
  const res = await authFetch(`${BASE}/api/clusters/${clusterId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify({ label }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getUngroupedFaces() {
  const res = await authFetch(`${BASE}/api/ungrouped`);
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<FaceInfo[]>;
}

export interface JobState {
  id: string;
  status: "pending" | "running" | "completed" | "failed";
  progress: number;
  message: string;
  result: Record<string, number>;
}

export async function startPipeline(imageIds?: number[]) {
  const res = await authFetch(`${BASE}/api/pipeline`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify({ image_ids: imageIds ?? null }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<{ job_id: string }>;
}

export async function getJobStatus(jobId: string) {
  const res = await authFetch(`${BASE}/api/jobs/${jobId}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<JobState>;
}

export async function mergeClusters(sourceId: number, targetId: number) {
  const res = await authFetch(`${BASE}/api/clusters/merge`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify({
      source_cluster_id: sourceId,
      target_cluster_id: targetId,
    }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
