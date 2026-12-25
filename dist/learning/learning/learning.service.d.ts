import { CreateUserDto } from '../dto/create-user.dto.js';
export declare class LearningService {
    data: any[];
    objectData: any[];
    createUser(createUserDto: CreateUserDto): {
        message: string;
    };
    getAllData(): any[];
}
