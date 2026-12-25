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
import { Body, Controller, Get, Param, Post, UseGuards, UseInterceptors } from '@nestjs/common';
import { LearningService } from './learning.service.js';
import { CreateUserDto } from '../dto/create-user.dto.js';
import { UppercasePipe } from './uppercase/uppercase.pipe.js';
import { AgePipe } from './age/age.pipe.js';
import { AuthGuard } from '../guard/auth/auth.guard.js';
import { LoginInterceptor } from '../interceptor/login/login.interceptor.js';
let LearningController = class LearningController {
    learningService;
    constructor(learningService) {
        this.learningService = learningService;
    }
    getUserByName(name) {
        return `User name is: ${name}`;
    }
    getUserAge(age) {
        return `User age is: ${age}`;
    }
    createUser(createUserDto) {
        return this.learningService.createUser(createUserDto);
    }
    getAllUser() {
        return this.learningService.getAllData();
    }
};
__decorate([
    Get(':name'),
    __param(0, Param('name', UppercasePipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LearningController.prototype, "getUserByName", null);
__decorate([
    Get('age/:age'),
    __param(0, Param('age', AgePipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LearningController.prototype, "getUserAge", null);
__decorate([
    Post('createUser'),
    UseGuards(AuthGuard),
    UseInterceptors(LoginInterceptor),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateUserDto]),
    __metadata("design:returntype", void 0)
], LearningController.prototype, "createUser", null);
__decorate([
    Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LearningController.prototype, "getAllUser", null);
LearningController = __decorate([
    Controller('learning'),
    __metadata("design:paramtypes", [LearningService])
], LearningController);
export { LearningController };
//# sourceMappingURL=learning.controller.js.map