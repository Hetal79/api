var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards, } from '@nestjs/common';
import { UserPostgressService } from './user-postgress.service.js';
import { CreateUserDto } from './dto/create.dto.js';
import { UpdateUserDto } from './dto/update.dto.js';
import { RegisterUserDto } from './dto/register.dto.js';
import { LoginUserDto } from './dto/login.dto.js';
import { JwtAuthGuard } from './auth/jwt-auth/jwt-auth.guard.js';
import { RolesGuard } from './auth/roles/roles.guard.js';
import { Roles } from './roles.decorator.js';
let UserPostgressController = class UserPostgressController {
    userPostgressService;
    constructor(userPostgressService) {
        this.userPostgressService = userPostgressService;
    }
    getAdminData() {
        return {
            message: 'welcome admin',
            data: 'only admin can access data'
        };
    }
    async createUser(createUserDto) {
        return this.userPostgressService.createUser(createUserDto);
    }
    async updateUser(id, updateUserDto) {
        return this.userPostgressService.updateUser(id, updateUserDto);
    }
    async findAll(name, email, page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc', request) {
        console.log(request);
        return this.userPostgressService.findAll(name, email, page, limit, sortBy, sortOrder);
    }
    async findOneById(id) {
        return this.userPostgressService.findOneById(id);
    }
    async deleteUser(id) {
        return this.userPostgressService.deleteUser(id);
    }
    async registerUser(registerUserDto) {
        return this.userPostgressService.registerUser(registerUserDto);
    }
    async login(loginUserDto) {
        return this.userPostgressService.userLogin(loginUserDto);
    }
};
__decorate([
    UseGuards(JwtAuthGuard, RolesGuard),
    Get('/adminUser'),
    Roles('admin'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UserPostgressController.prototype, "getAdminData", null);
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateUserDto]),
    __metadata("design:returntype", Promise)
], UserPostgressController.prototype, "createUser", null);
__decorate([
    Patch('/:id'),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateUserDto]),
    __metadata("design:returntype", Promise)
], UserPostgressController.prototype, "updateUser", null);
__decorate([
    UseGuards(JwtAuthGuard),
    Get('/getAll'),
    __param(0, Body('name')),
    __param(1, Body('email')),
    __param(2, Body('page')),
    __param(3, Body('limit')),
    __param(4, Body('sortBy')),
    __param(5, Body('sortOrder')),
    __param(6, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Number, Number, String, String, Object]),
    __metadata("design:returntype", Promise)
], UserPostgressController.prototype, "findAll", null);
__decorate([
    Get('/:id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UserPostgressController.prototype, "findOneById", null);
__decorate([
    Delete('/:id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UserPostgressController.prototype, "deleteUser", null);
__decorate([
    Post('/registerUser'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RegisterUserDto]),
    __metadata("design:returntype", Promise)
], UserPostgressController.prototype, "registerUser", null);
__decorate([
    Post('/login'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LoginUserDto]),
    __metadata("design:returntype", Promise)
], UserPostgressController.prototype, "login", null);
UserPostgressController = __decorate([
    Controller('user-postgress'),
    __metadata("design:paramtypes", [UserPostgressService])
], UserPostgressController);
export { UserPostgressController };
//# sourceMappingURL=user-postgress.controller.js.map