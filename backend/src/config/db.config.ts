import { PrismaClient } from '@prisma/client'
import logger from "../utils/logger";

export const prisma = new PrismaClient();   


async function connectDb() {
    try {
        await prisma.$connect()
        logger.info("✅ DB Connected")
    } catch (error) {
        logger.error(`Error while connecting to db ${error}`)
    }
}

export default connectDb