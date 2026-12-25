import { IsEmail, isEmpty, IsNotEmpty, IsString } from "class-validator";
import { Schema } from "mongoose";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
    password: string;
}