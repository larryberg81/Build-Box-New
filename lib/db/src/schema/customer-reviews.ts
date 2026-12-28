import { sql } from "drizzle-orm";
import { boolean, check, index, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { z } from "zod/v4";

export const customerReviewsTable = pgTable("customer_reviews", {
  id: serial("id").primaryKey(),
  quote: text("quote").notNull(),
  attribution: text("attribution").notNull(),
  published: boolean("published").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
  check("customer_reviews_quote_length", sql`char_length(btrim(${table.quote})) between 1 and 1200`),
  check("customer_reviews_attribution_length", sql`char_length(btrim(${table.attribution})) between 1 and 120`),
  index("customer_reviews_public_idx").on(table.published, table.createdAt, table.id),
]);

export const saveCustomerReviewSchema = z.strictObject({
  quote: z.string().trim().min(1).max(1200),
  attribution: z.string().trim().min(1).max(120),
  published: z.boolean(),
  permissionConfirmed: z.boolean(),
}).refine((value) => !value.published || value.permissionConfirmed, {
  message: "Confirm the review is genuine and approved for publication.",
});
