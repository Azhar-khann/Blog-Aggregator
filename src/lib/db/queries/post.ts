import { db} from "../index";
import { feed_follows, posts } from "../schema";
import {  desc, eq } from 'drizzle-orm';

export async function createPost(feedId: string, title: string, url: string, description: string, publishedAt?: Date){
    const [result] = await db.insert(posts).values({feedId, title, url, description, publishedAt}).returning();
    return result
}

export async function getPostsForUser(userId: string, limit: number){
    const result = await db.select({title:posts.title,description:posts.description,publishedAt:posts.publishedAt})
    .from(feed_follows).where(eq(feed_follows.userId, userId))
    .innerJoin(posts, eq(feed_follows.feedId , posts.feedId))
    .orderBy(desc(posts.publishedAt)).limit(limit)

    return result
}

export async function getPostsByUrl(url: string): Promise<typeof posts.$inferSelect | undefined>{
    const [result] = await db.select().from(posts).where(eq(posts.url, url))
    return result
}