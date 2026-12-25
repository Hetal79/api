var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
let LearningService = class LearningService {
    data = ['Hetal', 'Haresh', 'Rutvik', 'Smit', 'Shreya'];
    objectData = [{ name: 'Hetal', email: 'abc@gmail.com' }];
    createUser(createUserDto) {
        const newUser = {
            id: this.objectData.length + 1,
            ...createUserDto
        };
        this.objectData.push(newUser);
        return {
            message: 'User added happily',
        };
    }
    getAllData() {
        return this.objectData;
    }
};
LearningService = __decorate([
    Injectable()
], LearningService);
export { LearningService };
//# sourceMappingURL=learning.service.js.map