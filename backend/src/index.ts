import express, {type Express,type Request,type Response} from "express";
import cors from 'cors'
import helmet from "helmet";
import morgan from "morgan";
import { serverConfig } from "./config/server.config";
import apiRoutes from './routes'
import logger from "./utils/logger";
import connectDb from "./config/db.config";

const app:Express = express()


app.use(express.json({limit:'10mb'}))
app.use(helmet())
app.use(cors())
app.use(morgan("dev"))


app.get('/health',(req:Request,res:Response)=>{
    res.status(200).json({status:"OK",timestamp:new Date().toISOString()})
})


app.use('/api',apiRoutes)



app.listen(serverConfig.PORT, async ()=>{
    logger.info(`✅ Server is running on port ${serverConfig.PORT}`)
    await connectDb();
})

