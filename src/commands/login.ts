import { getUser } from "src/lib/db/queries/user"
import { setUser } from "../config"

export async function login(cmdName: string, ...args: string[]) {
    const [name] = args
    if (!name){
        throw new Error('the login handler expects a username argument.')
    }
    const user = await getUser(name)
    if (!user) {
        throw new Error("You are not registered")
    }
    setUser(name)
    console.log('user has been set')
}