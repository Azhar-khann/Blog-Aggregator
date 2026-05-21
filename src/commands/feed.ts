import { createFeed, createFeedFollow, deleteFeedFollow, getAllFeeds, getFeedByUrl, getFeedFollowsForUser } from "src/lib/db/queries/feed";
import { getUserById } from "src/lib/db/queries/user";
import { printFeed } from "src/lib/utils/print";
import { users } from "src/lib/db/schema";

type User = typeof users.$inferSelect

import { parseDuration } from "src/lib/utils/parseDuration";
import { scrapeFeeds } from "src/lib/feed/scrapeFeeds";

export async function aggFeed(cmdName: string, ...args: string[]) {
    const [timeBetweenReqs] = args
    const duration = parseDuration(timeBetweenReqs)
    console.log(`Collecting feeds every ${timeBetweenReqs}\n`)

    await scrapeFeeds().catch( (err: unknown) => 
        console.log(`Error fetching feed: ${err instanceof Error ? err.message : err}`) 
    );

    const interval = setInterval(() => {
        scrapeFeeds().catch( (err: unknown) => 
            console.log(`Error fetching feed: ${err instanceof Error ? err.message : err}`
        ));
    }, duration);

    await new Promise<void>((resolve) => {
        process.on("SIGINT", () => {
            console.log(" Shutting down feed aggregator...");
            clearInterval(interval);
            resolve();
        });
    });
}

export async function addFeed(cmdName: string, user: User, ...args: string[]) {
    const [name, url] = args
    const feed = await createFeed(name,url, user.id)
    await createFeedFollow(user.id, feed.id)
    printFeed(feed,user)
}


export async function getFeeds(cmdName: string, ...args: string[]) {
    const feeds = await getAllFeeds()
    
    for (const feed of feeds){
        const user = await getUserById(feed.userId)
        printFeed(feed,user)
    }
}

export async function follow(cmdName: string, user: User,  ...args: string[]) {
    const [url] = args
    const feed = await getFeedByUrl(url)
    const feedFollow = await createFeedFollow(user.id, feed.id)
    console.log(`Feed: ${feedFollow.feedName}`)
    console.log(`User: ${feedFollow.userName}`)
}



export async function following(cmdName: string, user: User, ...args: string[]) {
    const feedFollows = await getFeedFollowsForUser(user.id)

    for (const feedFollow of feedFollows){
        console.log(`Feeds: ${feedFollow.feedName}`)
    }
}

export async function unFollow(cmdName: string, user: User, ...args: string[]) {
    const [url] = args
    const feed = await getFeedByUrl(url)
    await deleteFeedFollow(user.id, feed.id)
}