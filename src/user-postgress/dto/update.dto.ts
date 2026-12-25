import { IsEmail, IsString, IsNotEmpty, IsInt, Min, IsOptional } from "class-validator";

export class UpdateUserDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsOptional()
    @IsString()
    @IsEmail()
    email: string;

    @IsOptional()
    @IsInt()
    @Min(18)
    age: number;

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    password: string;

}