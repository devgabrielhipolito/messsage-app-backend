import { Injectable } from '@nestjs/common';
import { CreateUser } from './dto/create-create-user.dto';
import { UsersRepository } from './user.repository';

@Injectable()
export class UserService {
    constructor(private readonly userRepository: UsersRepository) {}

    async createUser(data: CreateUser) {
        return await this.userRepository.createAccount(data);
    }

    async findUserByEmail(email: string) {
        return this.userRepository.findEmail(email);
    }

    async getUsers() {
        return await this.userRepository.getUsers();
    }
}
