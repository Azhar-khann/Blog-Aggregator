import { createUser, getUser, deleteUsers, getAllUsers } from "../lib/db/queries/user"
import { readConfig, setUser } from "../config"

export async function registerUser(cmdName: string, ...args: string[]) {
    const [name] = args
    if (!name){
        throw new Error('the register handler expects a name argument')
    }
    const existingUser = await getUser(name)
    if (existingUser){
        throw new Error('user already exists')
    }
    const user = await createUser(name)
    setUser(name)
    console.log('new user is created:\n', user)
}

export async function reset(cmdName: string, ...args: string[]) {
    await deleteUsers()
    console.log('all users deleted')
}


export async function getUsers(cmdName: string, ...args: string[]) {
    const users = await getAllUsers()
    const loggedUser = readConfig()
    users.forEach(( user) => {
        if (user.name === loggedUser.currentUserName){
            console.log(`* ${user.name} (current)`)
        } else{
            console.log(`* ${user.name}`)
        }
    })
}
