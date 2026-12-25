import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity.js';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create.dto.js';
import { UpdateUserDto } from './dto/update.dto.js';
import { RegisterUserDto } from './dto/register.dto.js';
import * as bcrypt from 'bcrypt';
import { LoginUserDto } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserPostgressService {
    constructor(
        @InjectRepository(UserEntity) private userRepository: Repository<UserEntity>,
        private readonly jwtService:JwtService
    ) { }

    async createUser(createUserDto: CreateUserDto) {
        const newUser = await this.userRepository.create(createUserDto);
        if (!newUser) {
            throw new Error('User not created');
        }
        this.userRepository.save(newUser);
        return {
            data: newUser,
            message: 'User created successfully',
            success: true

        }
    }

    async registerUser(registerUserDto:RegisterUserDto){
        const existingUser = await this.userRepository.findOne({where:{email:registerUserDto.email}})
        if(existingUser){
            throw new ConflictException('Email Already exists')
        }
        const hassPassword = await bcrypt.hash(registerUserDto.password,10)
        const user  = {
            name:registerUserDto.name,
            email:registerUserDto.email,
            password:hassPassword,
            role:registerUserDto.role
        }
        const savedUser = await this.userRepository.create(user);
     
        this.userRepository.save(savedUser);
           const {password,...result} = savedUser
        return {
            data: result,
            message: 'User created successfully',
            success: true

        }
    }

     async userLogin(loginUserDto:LoginUserDto){
        const user = await this.userRepository.createQueryBuilder('user').addSelect('user.password').where('user.email=:email',{
            email : loginUserDto.email}).getOne();

        if(!user){
            throw new UnauthorizedException('Invalid Email')
        }
        const isPasswordValid = await bcrypt.compare(loginUserDto.password, user.password)
        if(!isPasswordValid){
            throw new UnauthorizedException('Invalid Password')
        }
        const payload = {
            sub:user.id,
            email:user.email,
            role:user.role
            
        }
        const accessToken = await this.jwtService.signAsync(payload)
        return{
            message:'Login Successful',
            access_Token:accessToken,
            data:{id:user.id,
            email:user.email,
            name:user.name,
            role:user.role}
        }
     }
    async updateUser(id: number, updateUserDto: UpdateUserDto) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        Object.assign(user, updateUserDto);
        return this.userRepository.save(user);
    }
    async findAll(name?: string, email?: string, page: number = 1, limit: number = 10, sortBy: string = 'createdAt',
        sortOrder: 'asc' | 'desc' = 'desc') {
        const query: any = {};
        if (name) {
            query.name = { $regex: name, $options: 'i' };
        }
        if (email) {
            query.email = { $regex: email, $options: 'i' };
        }
        const skip = (page - 1) * limit;
        const sort: any = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };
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
        }
    }

    async findOneById(id: number) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return {
            data: user,
            message: 'User found successfully',
            success: true
        }
    }
    async deleteUser(id: number) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        this.userRepository.remove(user);
        return {
            message: 'User deleted successfully',
            success: true
        }
    }
}
