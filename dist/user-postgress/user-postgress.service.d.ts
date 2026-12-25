import { UserEntity } from './user.entity.js';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create.dto.js';
import { UpdateUserDto } from './dto/update.dto.js';
import { RegisterUserDto } from './dto/register.dto.js';
import { LoginUserDto } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';
export declare class UserPostgressService {
    private userRepository;
    private readonly jwtService;
    constructor(userRepository: Repository<UserEntity>, jwtService: JwtService);
    createUser(createUserDto: CreateUserDto): Promise<{
        data: UserEntity;
        message: string;
        success: boolean;
    }>;
    registerUser(registerUserDto: RegisterUserDto): Promise<{
        data: {
            id: number;
            name: string;
            email: string;
            role: string;
            createdAt: Date;
            updatedAt: Date;
            posts: import("typeorm").Relation<import("../posts/post.entity.js").PostEntity[]>;
        };
        message: string;
        success: boolean;
    }>;
    userLogin(loginUserDto: LoginUserDto): Promise<{
        message: string;
        access_Token: string;
        data: {
            id: number;
            email: string;
            name: string;
            role: string;
        };
    }>;
    updateUser(id: number, updateUserDto: UpdateUserDto): Promise<UserEntity>;
    findAll(name?: string, email?: string, page?: number, limit?: number, sortBy?: string, sortOrder?: 'asc' | 'desc'): Promise<{
        data: UserEntity[];
        totalUsers: number;
        totalPages: number;
        currentPage: number;
        limit: number;
    }>;
    findOneById(id: number): Promise<{
        data: UserEntity;
        message: string;
        success: boolean;
    }>;
    deleteUser(id: number): Promise<{
        message: string;
        success: boolean;
    }>;
}
