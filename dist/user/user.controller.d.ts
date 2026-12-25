import { UserService } from './user.service.js';
import { CreateUserDto } from './user.dto.js';
import { UpdateUserDto } from './updateUser.dto.js';
export declare class UserController {
    private userService;
    constructor(userService: UserService);
    create(createUserDto: CreateUserDto, res: Express.Response): Promise<import("mongoose").Document<unknown, {}, import("./user.schema.js").User, {}, import("mongoose").DefaultSchemaOptions> & import("./user.schema.js").User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(name?: string, email?: string, page?: number, limit?: number, sortBy?: string, sortOrder?: 'asc' | 'desc'): Promise<{
        data: (import("mongoose").Document<unknown, {}, import("./user.schema.js").User, {}, import("mongoose").DefaultSchemaOptions> & import("./user.schema.js").User & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        } & {
            id: string;
        })[];
        totalUsers: number;
        totalPages: number;
        currentPage: number;
        limit: number;
    }>;
    findByEmail(email: string): Promise<(import("mongoose").Document<unknown, {}, import("./user.schema.js").User, {}, import("mongoose").DefaultSchemaOptions> & import("./user.schema.js").User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    findById(id: string): Promise<(import("mongoose").Document<unknown, {}, import("./user.schema.js").User, {}, import("mongoose").DefaultSchemaOptions> & import("./user.schema.js").User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    updateUser(id: string, updateUserDto: UpdateUserDto): Promise<(import("mongoose").Document<unknown, {}, import("./user.schema.js").User, {}, import("mongoose").DefaultSchemaOptions> & import("./user.schema.js").User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    deleteUser(id: string): Promise<{
        message: string;
        success: boolean;
        status: number;
        timeStamp: string;
    }>;
}
