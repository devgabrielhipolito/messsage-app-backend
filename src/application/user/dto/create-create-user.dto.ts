import {
    IsDate,
    IsDateString,
    IsEmail,
    IsOptional,
    IsString,
} from 'class-validator';

export class CreateUser {
    @IsString()
    fullName: string;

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
