import { IsEmail, IsString, IsNotEmpty, IsInt, Min, MinLength } from "class-validator";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty({message:'Name is required'})
    name: string;

    @IsString()
    @IsEmail({},{message:'Please Enter Valid Email'})
    email: string;

    @IsInt()
    @Min(18)
    age: number;

    @IsString()
    @IsNotEmpty({message:'Password is required'})
    @MinLength(8,{message:'Password must be 8 char long'})
    password: string;

}