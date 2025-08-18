import {type NextFunction, type Request,type Response} from 'express'
import { StatusCodes } from 'http-status-codes'
import { success } from 'zod'


class AuthController {

    async checkPing(req:Request,res:Response,next:NextFunction){
        res.status(200).json({status:"OK",msg:"PONG"})
    }

    async register(req:Request,res:Response,next:NextFunction){
        res.status(StatusCodes.NOT_IMPLEMENTED).json({success:true})
    }

    async login(req:Request,res:Response,next:NextFunction){
        res.status(StatusCodes.NOT_IMPLEMENTED).json({success:false,message:"This feature is not implemented yet"})
    }

    async logout(req:Request,res:Response,next:NextFunction){
        res.status(StatusCodes.NOT_IMPLEMENTED).json({success:true})
    }
    
    async verifyEmail(req:Request,res:Response,next:NextFunction){
        res.status(StatusCodes.NOT_IMPLEMENTED).json({success:true})
    }

    async refresh(req:Request,res:Response,next:NextFunction){
        res.status(StatusCodes.NOT_IMPLEMENTED).json({success:true})
    }
}


export default AuthController