import type { Prisma, PrismaClient, User } from "@prisma/client";

import type { IUserRepo } from "./user-repo.interface";


class UserRepository implements IUserRepo {

    constructor(private prisma:PrismaClient){}


    async create(data:Prisma.UserCreateInput):Promise<User>{
        return this.prisma.user.create({data})
    }
    
    async update(id:number,data:Prisma.UserUpdateInput):Promise<User>{
        return this.prisma.user.update({where:{id},data})
    }

    async findById(id:number):Promise<User | null>{
        return this.prisma.user.findUnique({where:{id}})
    }

    async findByEmail(email:string):Promise<User |null>{
        return this.prisma.user.findUnique({where:{email}})
    }
    
    async delete(id:number):Promise<User> {
        return this.prisma.user.delete({where:{id}})
    }

    async findMany(where?:Prisma.UserWhereInput):Promise<User[]>{
        return this.prisma.user.findMany({where})
    }

}