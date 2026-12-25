import { IsEmail, IsString, IsNotEmpty, MinLength } from "class-validator";

export class LoginUserDto {
    @IsString()
    @IsEmail({},{message:'Please Enter Valid Email'})
    email: string;

    @IsString()
    @IsNotEmpty({message:'Password is required'})
    password: string;

}