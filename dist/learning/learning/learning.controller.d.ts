import { LearningService } from './learning.service.js';
import { CreateUserDto } from '../dto/create-user.dto.js';
export declare class LearningController {
    private learningService;
    constructor(learningService: LearningService);
    getUserByName(name: string): string;
    getUserAge(age: string): string;
    createUser(createUserDto: CreateUserDto): {
        message: string;
    };
    getAllUser(): any[];
}
