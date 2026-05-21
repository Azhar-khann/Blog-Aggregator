import { readConfig } from "src/config";
import { getUser } from "src/lib/db/queries/user";
import { users } from "src/lib/db/schema";
import { CommandHandler } from "src/router";

type User = typeof users.$inferSelect

type UserCommandHandler = (
  cmdName: string,
  user: User,
  ...args: string[]
) => Promise<void>;


export function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler {
    return async (cmdName: string, ...args: string[]) => {
        const userName = readConfig().currentUserName
        const user = await getUser(userName);
        if (!user) {
            throw new Error(`User ${userName} not found`);
        }
        await handler(cmdName, user, ...args)
    }

}