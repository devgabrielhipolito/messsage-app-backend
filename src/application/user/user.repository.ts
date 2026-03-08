import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUser } from './dto/create-create-user.dto';
import { PrismaClient } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersRepository {
    constructor(private readonly prismaService: PrismaService) {}

    async createAccount(data: CreateUser) {
        try {
            const emailExists = await this.findEmail(data.email);

            if (emailExists) {
                throw new Error('This email already exists.');
            }

            const createUser = await this.prismaService.user.create({
                data,
            });

            return createUser;
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    async findEmail(email: string) {
        return await this.prismaService.user.findFirst({ where: { email } });
    }

    async getUsers() {
        return await this.prismaService.user.findMany();
    }
}
