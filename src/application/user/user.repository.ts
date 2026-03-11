import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUser } from './dto/create-create-user.dto';
import { PrismaClient } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { hashPassword } from 'src/utils/crypt-password.utils';
import { UserFilterDto } from './dto/user-filter.dto';
import { buildWhereContains } from 'src/utils/build-where';

@Injectable()
export class UsersRepository {
    constructor(private readonly prismaService: PrismaService) {}

    async createAccount(data: CreateUser) {
        try {
            const emailLowerCase = data.email.toLowerCase();
            const emailExists = await this.findEmail(emailLowerCase);

            if (emailExists) {
                throw new Error('This email already exists.');
            }

            const newHash = await hashPassword(data.password);
            const createUser = await this.prismaService.user.create({
                data: {
                    ...data,
                    email: data.email.toLowerCase(),
                    password: newHash,
                    birthday: new Date(data.birthday),
                },
            });

            return createUser;
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    async findEmail(email: string) {
        return await this.prismaService.user.findFirst({ where: { email } });
    }

    async getUsers(data: UserFilterDto) {
        return await this.prismaService.user.findMany({
            where: buildWhereContains(data),
            select: { fullName: true, id: true },
        });
    }
}
