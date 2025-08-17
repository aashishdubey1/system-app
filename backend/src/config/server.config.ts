import {configDotenv} from 'dotenv'

configDotenv();

export const serverConfig = {
    PORT:process.env.PORT,
    BUN_ENV:process.env.BUN_ENV,
    DB_URL:process.env.DB_URL,
}
