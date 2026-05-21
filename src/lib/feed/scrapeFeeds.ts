import { fetchFeed } from "./fetchFeed";
import { markFeedFetched, getNextFeedToFetch } from "../db/queries/feed";
import { createPost, getPostsByUrl } from "../db/queries/post";
import { parseTimeStamp } from "../utils/parseTimestamp";

export async function scrapeFeeds(){
    
    const feedToFetch = await getNextFeedToFetch()
    if (!feedToFetch) {
        throw new Error('No feeds in the DB')
    }
    const feed = await fetchFeed(feedToFetch.url)

    await markFeedFetched(feedToFetch.id)

    console.log(`\nFetched feed: ${feedToFetch.name} at url: ${feedToFetch.url}\n`)

    const items = feed.channel.item

    for (const item of items){
        const {title, link, description, pubDate} = item
        const date = parseTimeStamp(pubDate)
        if (await getPostsByUrl(link)) continue
        
        await createPost(feedToFetch.id, title, link, description, date ?? undefined)
    }
}