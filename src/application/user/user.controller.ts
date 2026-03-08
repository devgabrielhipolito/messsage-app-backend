import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUser } from './dto/create-create-user.dto';

@Controller('api/user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Post('create')
    async createUser(@Body() user: CreateUser) {
        return await this.userService.createUser(user);
    }

    @Get()
    async getUsers() {
        return await this.userService.getUsers();
    }
}
