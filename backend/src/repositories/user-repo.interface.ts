
import {Prisma, type User,} from '@prisma/client'


export interface IUserRepo {
    create:(data:Prisma.UserCreateInput) => Promise<User>
    update:(id:number,data:Prisma.UserUpdateInput) => Promise<User>
    delete:(id:number) => Promise<User>
    findMany:(where?:Prisma.UserWhereInput)=> Promise<User[]>
    findById:(id:number) => Promise<User | null>
    findByEmail:(email:string) => Promise<User | null>
}