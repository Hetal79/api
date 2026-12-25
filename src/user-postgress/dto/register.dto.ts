import { IsEmail, IsString, IsNotEmpty, IsInt, Min, MinLength, isNotEmpty } from "class-validator";

export class RegisterUserDto {
    @IsString()
    @IsNotEmpty({message:'Name is required'})
    name: string;

    @IsString()
    @IsEmail({},{message:'Please Enter Valid Email'})
    email: string;

    @IsString()
    @IsNotEmpty({message:'Password is required'})
    @MinLength(8,{message:'Password must be 8 char long'})
    password: string;

    @IsString()
    @IsNotEmpty({message:'rele is required'})
    role:string

}