import { IsString } from 'class-validator';

export class UserFilterDto {
    @IsString()
    name?: string;

    @IsString()
    location?: string;

}
