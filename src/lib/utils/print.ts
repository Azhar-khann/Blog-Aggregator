import { feeds, users } from "../db/schema";

type Feed = typeof feeds.$inferSelect;
type User = typeof users.$inferSelect

export function printFeed(feed: Feed, user:User){
    console.log(`Feed: ${feed.name}`)
    console.log(`URL: ${feed.url}`)
    console.log(`User: ${user.name}`)
}