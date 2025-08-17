import {type NextFunction, type Request,type Response} from 'express'


class AuthController {

    async checkPing(req:Request,res:Response,next:NextFunction){
        res.status(200).json({status:"OK",msg:"PONG"})
    }

}


export default AuthController