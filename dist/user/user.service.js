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
import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.schema.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
let UserService = class UserService {
    userModel;
    constructor(userModel) {
        this.userModel = userModel;
    }
    async createUser(createUserDto) {
        return this.userModel.create(createUserDto);
    }
    async findAll(name, email, page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc') {
        const query = {};
        if (name) {
            query.name = { $regex: name, $options: 'i' };
        }
        if (email) {
            query.email = { $regex: email, $options: 'i' };
        }
        const skip = (page - 1) * limit;
        const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };
        const totalUsers = await this.userModel.countDocuments(query);
        const totalPages = Math.ceil(totalUsers / limit);
        const data = await (await this.userModel.find(query).sort(sort).skip(skip).limit(limit));
        return {
            data: data,
            totalUsers: totalUsers,
            totalPages: totalPages,
            currentPage: page,
            limit: limit
        };
    }
    async findByEmail(email) {
        return this.userModel.findOne({ email });
    }
    async findById(id) {
        return this.userModel.findById(id);
    }
    async updateUser(id, updateUserDto) {
        return this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true });
    }
    async deleteUser(id) {
        const user = await this.userModel.findByIdAndDelete(id);
        console.log("user", user);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return {
            message: 'User deleted successfully',
            success: true,
            status: 200,
            timeStamp: new Date().toISOString(),
        };
    }
};
UserService = __decorate([
    Injectable(),
    __param(0, InjectModel(User.name)),
    __metadata("design:paramtypes", [Model])
], UserService);
export { UserService };
//# sourceMappingURL=user.service.js.map