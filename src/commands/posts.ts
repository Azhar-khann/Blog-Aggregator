import { getPostsForUser } from "src/lib/db/queries/post"
import { users } from "src/lib/db/schema"

type User = typeof users.$inferSelect

export async function browse(cmdName: string, user: User, ...args: string[]){
    const [limitStr = "2"] = args
    const posts = await getPostsForUser(user.id, Number(limitStr))
    posts.forEach((post) => {
        console.log(`\nTitle: ${post.title}`)
        console.log(`Description: ${post.description}`)
        console.log(`Published: ${post.publishedAt?.toUTCString()}`)
    })
}