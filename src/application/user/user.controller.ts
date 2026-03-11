import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUser } from './dto/create-create-user.dto';
import { UserFilterDto } from './dto/user-filter.dto';

@Controller('api/user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get()
    async getUsers(@Param() data:UserFilterDto) {
        return await this.userService.getUsers(data);
    }

    @Post('create')
    async createUser(@Body() user: CreateUser) {
        return await this.userService.createUser(user);
    }
}
