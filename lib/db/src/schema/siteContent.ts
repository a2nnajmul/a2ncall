import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { z } from "zod/v4";

export const siteContentTable = pgTable("site_content", {
  key: text("key").primaryKey(),
  valueEn: text("value_en").notNull(),
  valueBn: text("value_bn").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export type SiteContent = typeof siteContentTable.$inferSelect;

export const SiteContentItem = z.object({
  key: z.string(),
  valueEn: z.string(),
  valueBn: z.string(),
  updatedAt: z.string(),
});

export const SiteContentMap = z.record(z.string(), z.object({ en: z.string(), bn: z.string() }));
