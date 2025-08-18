import { Router } from "express";
import AuthController from "../controllers/auth.controller";


const authController = new AuthController()
const router = Router()


router.post('/register',authController.register)

router.post('/login',authController.login)

router.get('/refresh',authController.refresh)  

router.get('/logout',authController.logout)

router.get('/verify-email',authController.verifyEmail)



export default router