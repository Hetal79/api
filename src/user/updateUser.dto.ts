import { IsEmail, isEmpty, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { Schema } from "mongoose";

export class UpdateUserDto {
    @IsString()
    @IsNotEmpty()
    @IsOptional()
    name?: string;

    @IsString()
    @IsEmail()
    @IsOptional()
    email?: string;

    @IsString()
    @IsNotEmpty()
    @IsOptional()
    password?: string;
}