import {
    BadRequestException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { compareSync } from 'bcrypt';
import { UserService } from '../user/user.service';
import { AuthUserDto } from './dto/auth-user.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService,
    ) {}

    async authUser(user: AuthUserDto) {
        try {
            const userExists = await this.userService.findUserByEmail(
                user.email,
            );

            if (!userExists) {
                throw new UnauthorizedException('Email or password invalid.');
            }

            const verifyPassword = await compareSync(
                user.password,
                userExists.password,
            );

            if (!verifyPassword) {
                throw new UnauthorizedException('Email or passwkord invalid.');
            }

            const token = await this.jwtService.sign({
                sub: userExists.id,
                email: userExists.email,
                fullName: userExists.fullName,
                birthday: userExists.birthday,
            });

            return {
                acessToken: token,
                email: userExists.email,
                fullName: userExists.fullName,
                phone: userExists.phone,
                birthday: userExists.birthday,
            };
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }
}
