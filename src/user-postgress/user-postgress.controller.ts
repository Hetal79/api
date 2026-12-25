import { Body, Controller, Delete, Get, MaxFileSizeValidator, Param, ParseFilePipe, Patch, Post, Query, Req, UploadedFile, UseGuards, UseInterceptors, } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UserPostgressService } from './user-postgress.service.js';
import { CreateUserDto } from './dto/create.dto.js';
import { UpdateUserDto } from './dto/update.dto.js';
import { RegisterUserDto } from './dto/register.dto.js';
import { LoginUserDto } from './dto/login.dto.js';
import { JwtAuthGuard } from './auth/jwt-auth/jwt-auth.guard.js';
import { RolesGuard } from './auth/roles/roles.guard.js';
import { Roles } from './roles.decorator.js';


type AuthenticatedRequest = Request & {
     user :{
        sub:number,
        email:string,
        iat:number,
        exp:string
    }
    
}
@Controller('user-postgress')
export class UserPostgressController {
    constructor(private readonly userPostgressService: UserPostgressService) { }
    @UseGuards(JwtAuthGuard,RolesGuard)
    @Get('/adminUser')
    @Roles('admin')
    getAdminData(){
        return {
            message:'welcome admin',
            data:'only admin can access data'
        }
    }
    @Post()
    async createUser(@Body() createUserDto: CreateUserDto) {
        return this.userPostgressService.createUser(createUserDto);
    }

    @Patch('/:id')
    async updateUser(@Param('id') id: number, @Body() updateUserDto: UpdateUserDto) {
        return this.userPostgressService.updateUser(id, updateUserDto);
    }

    @UseGuards(JwtAuthGuard)
    @Get('/getAll')
    async findAll(
        @Body('name') name?: string,
        @Body('email') email?: string,
        @Body('page') page: number = 1,
        @Body('limit') limit: number = 10,
        @Body('sortBy') sortBy: string = 'createdAt',
        @Body('sortOrder') sortOrder: 'asc' | 'desc' = 'desc',
        @Req()  request? :AuthenticatedRequest
    ) {
        console.log(request)
        return this.userPostgressService.findAll(name, email, page, limit, sortBy, sortOrder);
    }

    @Get('/:id')
    async findOneById(@Param('id') id: number) {
        return this.userPostgressService.findOneById(id);
    }

    @Delete('/:id')
    async deleteUser(@Param('id') id: number) {
        return this.userPostgressService.deleteUser(id);
    }

    @Post('/registerUser')
    async registerUser(@Body() registerUserDto:RegisterUserDto){
        return this.userPostgressService.registerUser(registerUserDto)
    }
    @Post('/login')
    async login(@Body() loginUserDto:LoginUserDto){
        return this.userPostgressService.userLogin(loginUserDto)
    }

 

}
