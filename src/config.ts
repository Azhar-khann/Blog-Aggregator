import fs from "fs";
import os from "os";
import path from "path";

export type Config = {
    dbUrl : string;
    currentUserName: string
}

export function setUser(name: string): void{
    const rawConfig = readConfig()
    const config: Config = {dbUrl: rawConfig.dbUrl , currentUserName: name}
    writeConfig(config)
}

export function readConfig(): Config{
    const configPath = getConfigFilePath()
    const config = fs.readFileSync(configPath, 'utf-8')
    return validateConfig(config)
}




function getConfigFilePath(): string{
    const configPath = path.join(os.homedir(),'.gatorconfig.json')
    return configPath
}

function validateConfig(rawConfig: any): Config {
    const config = JSON.parse(rawConfig)
    if (!('db_url' in config)){
        throw new Error('db_url does not exist in config object')
    }

    if (!('current_user_name' in config)){
        throw new Error('current_user_name does not exist in config object')
    }

    return {
        dbUrl: config.db_url,
        currentUserName: config.current_user_name
    }
}


function writeConfig(cfg: Config): void {
    const cfgJson = JSON.stringify({
        db_url: cfg.dbUrl, 
        current_user_name: cfg.currentUserName
    })
    const configPath = getConfigFilePath()
    fs.writeFileSync(configPath, cfgJson)
}
