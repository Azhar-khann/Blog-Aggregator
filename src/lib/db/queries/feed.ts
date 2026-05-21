import { db} from "../index";
import { feeds, feed_follows, users } from "../schema";
import { eq, and, sql, asc, desc } from 'drizzle-orm';

export async function createFeed(name: string, url: string, userId: string) {
  const [result] = await db.insert(feeds).values({ name: name, url:url, userId: userId }).returning();
  return result;
}


export async function getAllFeeds() {
  const result = await db.select().from(feeds)
  return result;
}

export async function createFeedFollow(userId: string, feedId: string) {
    const [newFeedFollow] = await db.insert(feed_follows).values({userId:userId, feedId: feedId}).returning();


    const [result] = await db.select({ id: feed_follows.id , createdAt: feed_follows.createdAt , updatedAt: feed_follows.updatedAt, feedName:feeds.name, userName:users.name})
    .from(feed_follows).where(eq(feed_follows.id , newFeedFollow.id))
    .innerJoin(users, eq(users.id, newFeedFollow.userId))
    .innerJoin(feeds, eq(feeds.id, newFeedFollow.feedId))

    return result
}

export async function getFeedByUrl(url: string) {
    const [result] = await db.select().from(feeds).where(eq(feeds.url , url))
    return result
}

export async function getFeedFollowsForUser(userId: string) {
    const result = await db.select({feedName:feeds.name, userName:users.name}).from(feed_follows).where(eq(feed_follows.userId , userId))
    .innerJoin(feeds, eq(feeds.id, feed_follows.feedId))
    .innerJoin(users, eq(users.id, feed_follows.userId))

    return result
}

export async function deleteFeedFollow(userId: string, feedId: string){
  await db.delete(feed_follows)
  .where(and (eq(feed_follows.userId , userId ) , eq(feed_follows.feedId, feedId)))
}

export async function markFeedFetched(feedId: string){
  await db.update(feeds)
  .set({ updatedAt: sql`NOW()` , lastFetchedAt: sql`NOW()`})
  .where(eq(feeds.id, feedId));

}

export async function getNextFeedToFetch(){
  const [result] = await db.select().from(feeds)
  .orderBy(sql`${feeds.lastFetchedAt} asc nulls first`).limit(1)
  return result
}

