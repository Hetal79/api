import { UserPostgressService } from './user-postgress.service.js';
import { CreateUserDto } from './dto/create.dto.js';
import { UpdateUserDto } from './dto/update.dto.js';
import { RegisterUserDto } from './dto/register.dto.js';
import { LoginUserDto } from './dto/login.dto.js';
type AuthenticatedRequest = Request & {
    user: {
        sub: number;
        email: string;
        iat: number;
        exp: string;
    };
};
export declare class UserPostgressController {
    private readonly userPostgressService;
    constructor(userPostgressService: UserPostgressService);
    getAdminData(): {
        message: string;
        data: string;
    };
    createUser(createUserDto: CreateUserDto): Promise<{
        data: import("./user.entity.js").UserEntity;
        message: string;
        success: boolean;
    }>;
    updateUser(id: number, updateUserDto: UpdateUserDto): Promise<import("./user.entity.js").UserEntity>;
    findAll(name?: string, email?: string, page?: number, limit?: number, sortBy?: string, sortOrder?: 'asc' | 'desc', request?: AuthenticatedRequest): Promise<{
        data: import("./user.entity.js").UserEntity[];
        totalUsers: number;
        totalPages: number;
        currentPage: number;
        limit: number;
    }>;
    findOneById(id: number): Promise<{
        data: import("./user.entity.js").UserEntity;
        message: string;
        success: boolean;
    }>;
    deleteUser(id: number): Promise<{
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
    login(loginUserDto: LoginUserDto): Promise<{
        message: string;
        access_Token: string;
        data: {
            id: number;
            email: string;
            name: string;
            role: string;
        };
    }>;
}
export {};
