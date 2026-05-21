import { CommandsRegistry, registerCommand, runCommand } from "./router";
import { login } from "./commands/login";
import { getUsers, registerUser, reset } from "./commands/user";
import { addFeed, aggFeed, follow, following, getFeeds, unFollow } from "./commands/feed";
import { middlewareLoggedIn } from "./middleware/middlewareLoggedIn";
import { browse } from "./commands/posts";

async function main() {
    const commandRegistry: CommandsRegistry = {}
    registerCommand(commandRegistry, 'login', login)
    registerCommand(commandRegistry, 'register', registerUser)
    registerCommand(commandRegistry, 'reset', reset)
    registerCommand(commandRegistry, 'users', getUsers)
    registerCommand(commandRegistry, 'agg', aggFeed)
    registerCommand(commandRegistry, 'addfeed',  middlewareLoggedIn(addFeed))
    registerCommand(commandRegistry, 'feeds', getFeeds)
    registerCommand(commandRegistry, 'follow', middlewareLoggedIn(follow))
    registerCommand(commandRegistry, 'following', middlewareLoggedIn(following))
    registerCommand(commandRegistry, 'unfollow', middlewareLoggedIn(unFollow))
    registerCommand(commandRegistry, 'browse', middlewareLoggedIn(browse))

    const cmdArgs = process.argv[2]
    const args = process.argv.slice(3)

    if (!cmdArgs){
        console.log('not enough arguments were provided')
        process.exit(1)
    }
    try{
        await runCommand(commandRegistry, cmdArgs, ...args)
    } catch (err: unknown) {
        if (err instanceof Error) console.error(err.message)
        process.exit(1)
    }
    process.exit(0)
}

main();