import { Router, type Request, type Response } from "express";
import { desc, eq } from "drizzle-orm";
import { customerReviewsTable, saveCustomerReviewSchema } from "@workspace/db/schema";
import salesAdmin from "../middlewares/salesAdmin.js";

const router = Router();
const database = async () => (await import("@workspace/db")).db;
const reviewFields = {
  id: customerReviewsTable.id,
  attribution: customerReviewsTable.attribution,
  quote: customerReviewsTable.quote,
};

router.get("/customer-reviews", async (req, res) => {
  res.set("Cache-Control", "no-store");
  try {
    const db = await database();
    const reviews = await db.select(reviewFields).from(customerReviewsTable)
      .where(eq(customerReviewsTable.published, true))
      .orderBy(desc(customerReviewsTable.createdAt), desc(customerReviewsTable.id)).limit(100);
    res.json(reviews);
  } catch {
    req.log.error("Could not read public customer reviews");
    res.status(503).json({ error: "Customer reviews are temporarily unavailable." });
  }
});

router.get("/admin/reviews", salesAdmin, async (req, res) => {
  try {
    const db = await database();
    res.json(await db.select({ ...reviewFields, published: customerReviewsTable.published })
      .from(customerReviewsTable).orderBy(desc(customerReviewsTable.createdAt), desc(customerReviewsTable.id)));
  } catch {
    req.log.error("Could not read administrator reviews");
    res.status(503).json({ error: "Could not load reviews. Try again later." });
  }
});

async function save(req: Request, res: Response, id?: number) {
  const parsed = saveCustomerReviewSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Enter the review and attribution, and confirm permission before publishing." });
    return;
  }
  const { quote, attribution, published } = parsed.data;
  try {
    const db = await database();
    const values = { quote, attribution, published };
    const rows = id === undefined
      ? await db.insert(customerReviewsTable).values(values).returning({ id: customerReviewsTable.id })
      : await db.update(customerReviewsTable).set(values).where(eq(customerReviewsTable.id, id))
        .returning({ id: customerReviewsTable.id });
    if (!rows[0]) {
      res.status(404).json({ error: "Review not found." });
      return;
    }
    res.status(id === undefined ? 201 : 200).json({ id: rows[0].id, published });
  } catch {
    req.log.error("Could not save administrator review");
    res.status(503).json({ error: "Save was not confirmed. Refresh the list before retrying." });
  }
}

router.post("/admin/reviews", salesAdmin, (req, res) => save(req, res));
router.put("/admin/reviews/:id", salesAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    res.status(400).json({ error: "Invalid review ID." });
    return;
  }
  return save(req, res, id);
});

export default router;
