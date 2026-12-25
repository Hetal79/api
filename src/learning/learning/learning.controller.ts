import { Body, Controller, Get, HttpCode, Param, Post, Query, Res, UseFilters, UseGuards, UseInterceptors } from '@nestjs/common';
import { LearningService } from './learning.service.js';
import express from 'express';
import { CreateUserDto } from '../dto/create-user.dto.js';
import { UppercasePipe } from './uppercase/uppercase.pipe.js';
import { AgePipe } from './age/age.pipe.js';
import { HttpExceptionFilter } from '../common/filter/http-exception/http-exception.filter.js';
import { AuthGuard } from '../guard/auth/auth.guard.js';
import { LoginInterceptor } from '../interceptor/login/login.interceptor.js';

@Controller('learning')
// @UseFilters(HttpExceptionFilter) // custom exceptin filter for specific cotroller4
// @UseGuards(AuthGuard) // Apply the AuthGuard to this controller
// @UseInterceptors(LoginInterceptor) // Apply the LoginInterceptor to this controller
export class LearningController {
    constructor(private learningService:LearningService){}
    // @Get()
    // GetAll():string[]{
    //     return this.learningService.getAllData()
    // }

    @Get(':name')
    getUserByName(@Param('name',UppercasePipe) name :string ){
        return `User name is: ${name}`
    }
    @Get('age/:age')
    getUserAge(@Param('age',AgePipe) age :string ){
        return `User age is: ${age}`
    }

    // @Get()
    // getUserList(@Query('page') page:string){
    //     return `list page No:${page}`
    // }

    @Post('createUser')
    @UseGuards(AuthGuard) // Apply the AuthGuard to this route
    @UseInterceptors(LoginInterceptor) // Apply the LoginInterceptor to this route
    createUser(@Body() createUserDto:CreateUserDto){
        return this.learningService.createUser(createUserDto)
    }

    // @Get('getUser')
    // // @HttpCode(200)
    // getUser(@Res() res:express.Response){
    //     res.status(203).json({
    //         success:true,
    //         message:'user Found'
    //     })
    // }
    @Get()
    getAllUser(){
        return this.learningService.getAllData();
    }
}
