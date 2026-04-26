import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const blogPostsTable = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  titleBn: text("title_bn"),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull(),
  excerptBn: text("excerpt_bn"),
  content: text("content").notNull(),
  contentBn: text("content_bn"),
  category: text("category").notNull().default("general"),
  imageUrl: text("image_url"),
  author: text("author").notNull().default("VSB Team"),
  published: boolean("published").notNull().default(false),
  adEnabled: boolean("ad_enabled").notNull().default(false),
  adTitle: text("ad_title"),
  adDescription: text("ad_description"),
  adLink: text("ad_link"),
  adLinkText: text("ad_link_text"),
  adImageUrl: text("ad_image_url"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertBlogPostSchema = createInsertSchema(blogPostsTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type BlogPost = typeof blogPostsTable.$inferSelect;
