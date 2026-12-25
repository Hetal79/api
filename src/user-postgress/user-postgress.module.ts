import { Module } from '@nestjs/common';
import { UserEntity } from './user.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserPostgressService } from './user-postgress.service.js';
import { UserPostgressController } from './user-postgress.controller.js';
import {JwtModule} from '@nestjs/jwt'
import { ConfigService } from '@nestjs/config';
import { JwtAuthGuard } from './auth/jwt-auth/jwt-auth.guard.js';
import { RolesGuard } from './auth/roles/roles.guard.js';

@Module({
    imports: [
        TypeOrmModule.forFeature([UserEntity]),
        JwtModule.registerAsync({
            inject:[ConfigService],
            useFactory:(configService:ConfigService) =>{
                const secrete = configService.get<string>('JWT_SECRETE')
                if(!secrete){
                    throw new Error('JWT is not configured')
                }
                return {
                    secret:secrete,
                    signOptions:{
                        expiresIn:'15m'
                    }
                }
            }
        })
    ],
    providers: [UserPostgressService,JwtAuthGuard, RolesGuard],
    controllers: [UserPostgressController],
    exports: [TypeOrmModule.forFeature([UserEntity])]
})
export class UserPostgressModule { }

