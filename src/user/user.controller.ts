import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post, Query, Res, UseFilters } from '@nestjs/common';
import { UserService } from './user.service.js';
import { CreateUserDto } from './user.dto.js';
import { HttpExceptionFilter } from '../learning/common/filter/http-exception/http-exception.filter.js';
import { get } from 'http';
import { UpdateUserDto } from './updateUser.dto.js';

@Controller('user')
// @UseFilters(HttpExceptionFilter)
export class UserController {
    constructor(private userService: UserService) {}

    @Post()
    create(@Body() createUserDto: CreateUserDto,@Res() res:Express.Response) {
        return this.userService.createUser(createUserDto);
    }

    @Get()
    findAll(@Query('name') name?: string,
            @Query('email') email?: string,
            @Query('page') page : number=1, 
            @Query('limit') limit: number=10,
            @Query('sortBy') sortBy: string = 'createdAt',
            @Query('sortOrder') sortOrder: 'asc' | 'desc' = 'desc'
        ) {
            return this.userService.findAll(name, email, Number(page), Number(limit), sortBy, sortOrder);
        }

    @Get('search/')
    findByEmail(@Query('email') email: string) {
        return this.userService.findByEmail(email);
    }
    @Get('/:id')
    findById(@Param('id') id: string) {
        return this.userService.findById(id);
    }
    @Patch('/:id')
    updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
        return this.userService.updateUser(id, updateUserDto);
    }

    @Delete('/:id')
    async deleteUser(@Param('id') id: string) {
      return this.userService.deleteUser(id);
    }

}
