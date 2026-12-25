var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
let AgePipe = class AgePipe {
    transform(value, metadata) {
        const age = Number(value);
        if (isNaN(age)) {
            throw new BadRequestException("Please send valid age");
        }
        if (age < 18) {
            throw new BadRequestException("Age must be greate than 18");
        }
        return age;
    }
};
AgePipe = __decorate([
    Injectable()
], AgePipe);
export { AgePipe };
//# sourceMappingURL=age.pipe.js.map