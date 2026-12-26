export type PublicReview = { id: number; quote: string; attribution: string };
export type AdminReview = PublicReview & { published: boolean };

export async function reviewsRequest<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(endpoint, { credentials: "same-origin", ...options });
  if (!response.ok) {
    const payload: { error?: unknown } | null = await response.json().catch(() => null);
    throw new Error(typeof payload?.error === "string" ? payload.error : "Customer reviews are temporarily unavailable.");
  }
  return response.json() as Promise<T>;
}
