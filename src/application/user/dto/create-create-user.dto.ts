import {
    IsDate,
    IsDateString,
    IsEmail,
    IsOptional,
    IsString,
} from 'class-validator';

export class CreateUser {
    @IsString()
    firstName: string;

    @IsString()
    lastName: string;

    @IsEmail()
    email: string;

    @IsString()
    password: string;

    @IsDateString()
    birthday: string;

    @IsOptional()
    @IsString()
    phone: string;
}
