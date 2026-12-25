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
import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity.js';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
let UserPostgressService = class UserPostgressService {
    userRepository;
    jwtService;
    constructor(userRepository, jwtService) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }
    async createUser(createUserDto) {
        const newUser = await this.userRepository.create(createUserDto);
        if (!newUser) {
            throw new Error('User not created');
        }
        this.userRepository.save(newUser);
        return {
            data: newUser,
            message: 'User created successfully',
            success: true
        };
    }
    async registerUser(registerUserDto) {
        const existingUser = await this.userRepository.findOne({ where: { email: registerUserDto.email } });
        if (existingUser) {
            throw new ConflictException('Email Already exists');
        }
        const hassPassword = await bcrypt.hash(registerUserDto.password, 10);
        const user = {
            name: registerUserDto.name,
            email: registerUserDto.email,
            password: hassPassword,
            role: registerUserDto.role
        };
        const savedUser = await this.userRepository.create(user);
        this.userRepository.save(savedUser);
        const { password, ...result } = savedUser;
        return {
            data: result,
            message: 'User created successfully',
            success: true
        };
    }
    async userLogin(loginUserDto) {
        const user = await this.userRepository.createQueryBuilder('user').addSelect('user.password').where('user.email=:email', {
            email: loginUserDto.email
        }).getOne();
        if (!user) {
            throw new UnauthorizedException('Invalid Email');
        }
        const isPasswordValid = await bcrypt.compare(loginUserDto.password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid Password');
        }
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role
        };
        const accessToken = await this.jwtService.signAsync(payload);
        return {
            message: 'Login Successful',
            access_Token: accessToken,
            data: { id: user.id,
                email: user.email,
                name: user.name,
                role: user.role }
        };
    }
    async updateUser(id, updateUserDto) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        Object.assign(user, updateUserDto);
        return this.userRepository.save(user);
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
        const totalUsers = await this.userRepository.count(query);
        const totalPages = Math.ceil(totalUsers / limit);
        const data = await this.userRepository.find({
            where: query,
            order: sort,
            skip: skip,
            take: limit
        });
        return {
            data: data,
            totalUsers: totalUsers,
            totalPages: totalPages,
            currentPage: page,
            limit: limit
        };
    }
    async findOneById(id) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return {
            data: user,
            message: 'User found successfully',
            success: true
        };
    }
    async deleteUser(id) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        this.userRepository.remove(user);
        return {
            message: 'User deleted successfully',
            success: true
        };
    }
};
UserPostgressService = __decorate([
    Injectable(),
    __param(0, InjectRepository(UserEntity)),
    __metadata("design:paramtypes", [Repository,
        JwtService])
], UserPostgressService);
export { UserPostgressService };
//# sourceMappingURL=user-postgress.service.js.map