var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { UserEntity } from './user.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserPostgressService } from './user-postgress.service.js';
import { UserPostgressController } from './user-postgress.controller.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { JwtAuthGuard } from './auth/jwt-auth/jwt-auth.guard.js';
import { RolesGuard } from './auth/roles/roles.guard.js';
let UserPostgressModule = class UserPostgressModule {
};
UserPostgressModule = __decorate([
    Module({
        imports: [
            TypeOrmModule.forFeature([UserEntity]),
            JwtModule.registerAsync({
                inject: [ConfigService],
                useFactory: (configService) => {
                    const secrete = configService.get('JWT_SECRETE');
                    if (!secrete) {
                        throw new Error('JWT is not configured');
                    }
                    return {
                        secret: secrete,
                        signOptions: {
                            expiresIn: '15m'
                        }
                    };
                }
            })
        ],
        providers: [UserPostgressService, JwtAuthGuard, RolesGuard],
        controllers: [UserPostgressController],
        exports: [TypeOrmModule.forFeature([UserEntity])]
    })
], UserPostgressModule);
export { UserPostgressModule };
//# sourceMappingURL=user-postgress.module.js.map