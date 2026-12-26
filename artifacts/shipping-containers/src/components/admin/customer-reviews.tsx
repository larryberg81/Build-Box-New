import { useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { reviewsRequest, type AdminReview } from "@/lib/customer-reviews";

const adminKey = ["admin-customer-reviews"];
const control = "w-full border border-border bg-background px-3 py-2 text-sm";
const button = "border border-border bg-card px-4 py-2 text-sm font-semibold hover:bg-muted disabled:opacity-50";

export function AdminCustomerReviews() {
  const client = useQueryClient();
  const reviews = useQuery({
    queryKey: adminKey,
    queryFn: ({ signal }) => reviewsRequest<AdminReview[]>("/api/admin/reviews", { signal }),
    retry: false,
  });
  const [editing, setEditing] = useState<AdminReview | "new" | null>(null);
  const [notice, setNotice] = useState<{ error: boolean; message: string } | null>(null);
  const [busy, setBusy] = useState(false);

  function edit(review: AdminReview | "new") {
    setNotice(null);
    setEditing(review);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (editing === null || busy) return;
    const data = new FormData(event.currentTarget);
    const id = editing === "new" ? undefined : editing.id;
    const published = data.get("visibility") === "published";
    const permissionConfirmed = data.has("permission");
    if (published && !permissionConfirmed) {
      setNotice({ error: true, message: "Confirm permission to publish this review and attribution." });
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      await reviewsRequest(id === undefined ? "/api/admin/reviews" : `/api/admin/reviews/${id}`, {
        method: id === undefined ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quote: data.get("quote"), attribution: data.get("attribution"), published, permissionConfirmed }),
      });
      setEditing(null);
      setNotice({ error: false, message: published ? "Review published." : "Review saved as hidden." });
      await Promise.all([
        client.invalidateQueries({ queryKey: adminKey }),
        client.invalidateQueries({ queryKey: ["public-customer-reviews"] }),
      ]);
    } catch (error) {
      setNotice({ error: true, message: error instanceof Error ? error.message : "Could not save the review." });
    } finally {
      setBusy(false);
    }
  }

  const current = editing === "new" ? null : editing;

  return (
    <section id="admin-customer-reviews" aria-labelledby="admin-customer-reviews-heading" className="space-y-4 border-t border-border pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="admin-customer-reviews-heading" className="text-xl font-bold">Customer Reviews</h2>
          <p className="text-sm text-muted-foreground">Only published reviews appear on the homepage.</p>
        </div>
        <button type="button" className={button} disabled={busy || reviews.isError || reviews.isPending} onClick={() => edit("new")}>Add review</button>
      </div>
      {notice && <p role={notice.error ? "alert" : "status"}>{notice.message}</p>}
      {reviews.isPending && <p role="status">Loading reviews…</p>}
      {reviews.isError && <p role="alert">{reviews.error.message} <button type="button" className={button} onClick={() => reviews.refetch()}>Retry</button></p>}
      {editing && (
        <form key={current?.id ?? "new"} onSubmit={save} className="space-y-4 border border-border bg-card p-4">
          <h3 className="font-bold">{current ? "Edit review" : "New review"}</h3>
          <label className="block space-y-1">
            <span>Customer attribution</span>
            <input name="attribution" required maxLength={120} defaultValue={current?.attribution ?? ""} className={control} />
          </label>
          <label className="block space-y-1">
            <span>Review text</span>
            <textarea name="quote" required maxLength={1200} rows={4} defaultValue={current?.quote ?? ""} className={control} />
          </label>
          <label className="block space-y-1">
            <span>Visibility</span>
            <select name="visibility" defaultValue={current?.published ? "published" : "hidden"} className={control}>
              <option value="hidden">Hidden</option>
              <option value="published">Published on homepage</option>
            </select>
          </label>
          <label className="flex items-start gap-2 text-sm">
            <input name="permission" type="checkbox" className="mt-1" />
            <span>I confirm this is a genuine review and the customer approved public use of this quote and attribution.</span>
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="submit" className="bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50" disabled={busy}>{busy ? "Saving…" : "Save review"}</button>
            <button type="button" className={button} disabled={busy} onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </form>
      )}
      {reviews.data?.length === 0 && <p className="text-sm text-muted-foreground">No reviews have been added yet.</p>}
      {reviews.data && reviews.data.length > 0 && (
        <ul className="divide-y divide-border border border-border">
          {reviews.data.map((review) => (
            <li key={review.id} className="flex flex-wrap items-start justify-between gap-3 p-4">
              <div className="min-w-0 max-w-2xl break-words">
                <p className="font-semibold">{review.attribution} <span className="text-xs text-muted-foreground">· {review.published ? "Published" : "Hidden"}</span></p>
                <p className="text-sm text-muted-foreground">{review.quote}</p>
              </div>
              <button type="button" className={button} disabled={busy} onClick={() => edit(review)}>Edit <span className="sr-only">review by {review.attribution}</span></button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
