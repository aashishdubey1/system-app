import {z} from 'zod'


export const userLoginDTO = z.object({
    email:z.email("Invalid Email").trim().toLowerCase(),
    password:z.string().min(8,"Password length is short").trim()
})

export const userRegisterDTO = z.object({
    firstName:z.string().min(3,"firstname required").trim(),
    lastName:z.string().min(2,'lastname is required').trim(),
    email:z.email("Invalid Email").trim().toLowerCase(),
    password:z.string().min(8,"Password length is short").trim()
})



export type userLoginType = z.infer<typeof userLoginDTO>

export type userRegisterType = z.infer<typeof userRegisterDTO>