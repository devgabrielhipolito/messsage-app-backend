// src/infra/prisma/prisma-user.repository.ts
import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/application/user/user-repository.interface';
import { PrismaService } from '../prisma.service';
import { User } from 'src/application/user/entities/user.entity';

@Injectable()
export class PrismaUserRepository implements UserRepository {
    constructor(private readonly prisma: PrismaService) {}

    async create(user: User): Promise<User> {
        const data = await this.prisma.user.create({
            data: {
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                password: user.password,
                birthday: user.birthday,
                phone: user.phone,
            },
        });

        return new User(
            data.firstName,
            data.lastName,
            data.email,
            data.password,
            data.birthday,
        );
    }

    async findByEmail(email: string): Promise<User | null> {
        const data = await this.prisma.user.findUnique({ where: { email } });

        if (!data) return null;

        return new User(
            data.firstName,
            data.lastName,
            data.email,
            data.password,
            data.birthday,
        );
    }
}
