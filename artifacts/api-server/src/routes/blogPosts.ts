import { Router, type IRouter } from "express";
import { eq, ne, and, desc } from "drizzle-orm";
import { db, blogPostsTable } from "@workspace/db";
import type { BlogPost } from "@workspace/db";
import {
  ListBlogPostsQueryParams,
  CreateBlogPostBody,
  GetBlogPostParams,
  UpdateBlogPostParams,
  UpdateBlogPostBody,
  DeleteBlogPostParams,
  GetRelatedBlogPostsParams,
  ListBlogPostsResponse,
  GetBlogPostResponse,
  UpdateBlogPostResponse,
  GetRelatedBlogPostsResponse,
} from "@workspace/api-zod";

function serializePost(post: BlogPost) {
  return {
    ...post,
    publishedAt: post.publishedAt ? post.publishedAt.toISOString() : null,
    createdAt: post.createdAt.toISOString(),
    updatedAt: post.updatedAt.toISOString(),
  };
}

const router: IRouter = Router();

router.get("/blog-posts", async (req, res): Promise<void> => {
  const parsed = ListBlogPostsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { published, category, limit, excludeId } = parsed.data;

  const conditions = [];

  if (published !== undefined) {
    conditions.push(eq(blogPostsTable.published, published === "true" || published === true));
  }

  if (category) {
    conditions.push(eq(blogPostsTable.category, String(category)));
  }

  if (excludeId) {
    conditions.push(ne(blogPostsTable.id, Number(excludeId)));
  }

  let query = db
    .select()
    .from(blogPostsTable)
    .orderBy(desc(blogPostsTable.createdAt))
    .$dynamic();

  if (conditions.length > 0) {
    query = query.where(and(...conditions));
  }

  if (limit) {
    query = query.limit(Number(limit));
  }

  const posts = await query;
  res.json(ListBlogPostsResponse.parse(posts.map(serializePost)));
});

router.post("/blog-posts", async (req, res): Promise<void> => {
  const parsed = CreateBlogPostBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const data = parsed.data;
  const insertData: typeof blogPostsTable.$inferInsert = {
    title: data.title,
    slug: data.slug,
    excerpt: data.excerpt,
    content: data.content,
    category: data.category,
    author: data.author,
    published: data.published,
  };

  if (data.titleBn != null) insertData.titleBn = data.titleBn;
  if (data.excerptBn != null) insertData.excerptBn = data.excerptBn;
  if (data.contentBn != null) insertData.contentBn = data.contentBn;
  if (data.imageUrl != null) insertData.imageUrl = data.imageUrl;
  if (data.adEnabled != null) insertData.adEnabled = data.adEnabled;
  if (data.adTitle != null) insertData.adTitle = data.adTitle;
  if (data.adDescription != null) insertData.adDescription = data.adDescription;
  if (data.adLink != null) insertData.adLink = data.adLink;
  if (data.adLinkText != null) insertData.adLinkText = data.adLinkText;
  if (data.adImageUrl != null) insertData.adImageUrl = data.adImageUrl;

  if (data.published && !insertData.publishedAt) {
    insertData.publishedAt = new Date();
  }

  const [post] = await db.insert(blogPostsTable).values(insertData).returning();
  res.status(201).json(GetBlogPostResponse.parse(serializePost(post)));
});

router.get("/blog-posts/:id", async (req, res): Promise<void> => {
  const params = GetBlogPostParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [post] = await db
    .select()
    .from(blogPostsTable)
    .where(eq(blogPostsTable.id, params.data.id));

  if (!post) {
    res.status(404).json({ error: "Blog post not found" });
    return;
  }

  res.json(GetBlogPostResponse.parse(serializePost(post)));
});

router.patch("/blog-posts/:id", async (req, res): Promise<void> => {
  const params = UpdateBlogPostParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateBlogPostBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const data = parsed.data;
  const updateData: Partial<typeof blogPostsTable.$inferInsert> = {};

  if (data.title !== undefined) updateData.title = data.title;
  if (data.titleBn !== undefined) updateData.titleBn = data.titleBn ?? undefined;
  if (data.slug !== undefined) updateData.slug = data.slug;
  if (data.excerpt !== undefined) updateData.excerpt = data.excerpt;
  if (data.excerptBn !== undefined) updateData.excerptBn = data.excerptBn ?? undefined;
  if (data.content !== undefined) updateData.content = data.content;
  if (data.contentBn !== undefined) updateData.contentBn = data.contentBn ?? undefined;
  if (data.category !== undefined) updateData.category = data.category;
  if (data.imageUrl !== undefined) updateData.imageUrl = data.imageUrl ?? undefined;
  if (data.author !== undefined) updateData.author = data.author;
  if (data.published !== undefined) {
    updateData.published = data.published;
    if (data.published) {
      updateData.publishedAt = new Date();
    }
  }
  if (data.adEnabled !== undefined) updateData.adEnabled = data.adEnabled;
  if (data.adTitle !== undefined) updateData.adTitle = data.adTitle ?? undefined;
  if (data.adDescription !== undefined) updateData.adDescription = data.adDescription ?? undefined;
  if (data.adLink !== undefined) updateData.adLink = data.adLink ?? undefined;
  if (data.adLinkText !== undefined) updateData.adLinkText = data.adLinkText ?? undefined;
  if (data.adImageUrl !== undefined) updateData.adImageUrl = data.adImageUrl ?? undefined;

  const [post] = await db
    .update(blogPostsTable)
    .set(updateData)
    .where(eq(blogPostsTable.id, params.data.id))
    .returning();

  if (!post) {
    res.status(404).json({ error: "Blog post not found" });
    return;
  }

  res.json(UpdateBlogPostResponse.parse(serializePost(post)));
});

router.delete("/blog-posts/:id", async (req, res): Promise<void> => {
  const params = DeleteBlogPostParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [post] = await db
    .delete(blogPostsTable)
    .where(eq(blogPostsTable.id, params.data.id))
    .returning();

  if (!post) {
    res.status(404).json({ error: "Blog post not found" });
    return;
  }

  res.sendStatus(204);
});

router.get("/blog-posts/:id/related", async (req, res): Promise<void> => {
  const params = GetRelatedBlogPostsParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const currentPost = await db
    .select()
    .from(blogPostsTable)
    .where(eq(blogPostsTable.id, params.data.id))
    .limit(1);

  if (!currentPost[0]) {
    res.json(GetRelatedBlogPostsResponse.parse([]));
    return;
  }

  const related = await db
    .select()
    .from(blogPostsTable)
    .where(
      and(
        ne(blogPostsTable.id, params.data.id),
        eq(blogPostsTable.published, true),
        eq(blogPostsTable.category, currentPost[0].category)
      )
    )
    .orderBy(desc(blogPostsTable.createdAt))
    .limit(3);

  if (related.length < 3) {
    const otherPosts = await db
      .select()
      .from(blogPostsTable)
      .where(
        and(
          ne(blogPostsTable.id, params.data.id),
          eq(blogPostsTable.published, true)
        )
      )
      .orderBy(desc(blogPostsTable.createdAt))
      .limit(3 - related.length);

    const existingIds = new Set(related.map((p) => p.id));
    const filtered = otherPosts.filter((p) => !existingIds.has(p.id));
    related.push(...filtered);
  }

  res.json(GetRelatedBlogPostsResponse.parse(related.map(serializePost)));
});

export default router;
