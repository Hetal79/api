import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.schema.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from './user.dto.js';

@Injectable()
export class UserService {
    constructor(
        @InjectModel(User.name)
        private userModel: Model<User>
    ) { }

    async createUser(createUserDto: CreateUserDto) {
        return this.userModel.create(createUserDto);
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
        const totalUsers = await this.userModel.countDocuments(query);
        const totalPages = Math.ceil(totalUsers / limit);
        const data = await (await this.userModel.find(query).sort(sort).skip(skip).limit(limit));
        // return this.userModel.find().skip(skip).limit(limit);
        return {
            data: data,
            totalUsers: totalUsers,
            totalPages: totalPages,
            currentPage: page,
            limit: limit
        }
    }

    async findByEmail(email: string) {
        return this.userModel.findOne({ email })
    }
    async findById(id: string) {
        return this.userModel.findById(id);
    }
    async updateUser(id: string, updateUserDto: Partial<CreateUserDto>) {
        return this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true });
    }

    async deleteUser(id: string) {
        const user = await this.userModel.findByIdAndDelete(id);
        console.log("user", user)
        if (!user) {
            throw new NotFoundException('User not found')
        }
        return {
            message: 'User deleted successfully',
            success: true,
            status: 200,
            timeStamp: new Date().toISOString(),
        }
        // return this.userModel.findByIdAndDelete(id);
    }
}
