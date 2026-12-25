var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ClaimsModule } from './claims/claims.module.js';
import { LearningModule } from './learning/learning/learning.module.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LoggerMiddleware } from './learning/middleware/logger/logger.middleware.js';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserPostgressModule } from './user-postgress/user-postgress.module.js';
import { PostsModule } from './posts/posts.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UploadsModule } from './uploads/uploads.module.js';
import { UploadsController } from './uploads/uploads.controller.js';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
const currentDir = dirname(fileURLToPath(import.meta.url));
export const { ObserveModule, ObserveInstrument } = createObserveModule();
const environment = process.env.NODE_ENV || 'development';
let AppModule = class AppModule {
    constructor() {
    }
    configure(consumer) {
        consumer.apply(LoggerMiddleware).forRoutes('*');
    }
};
AppModule = __decorate([
    Module({
        imports: [
            ThrottlerModule.forRoot([{
                    ttl: 60000,
                    limit: 10
                }]),
            ObserveModule.forRoot({
                appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
                appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
                serviceId: 'api',
            }),
            LearningModule,
            ConfigModule.forRoot({ isGlobal: true,
                envFilePath: [`.env.${environment}`, ".env"]
            }),
            MongooseModule.forRootAsync({
                inject: [ConfigService],
                useFactory: (config) => ({
                    uri: config.get('MONGO_URI'),
                })
            }),
            TypeOrmModule.forRootAsync({
                inject: [ConfigService],
                useFactory: (config) => ({
                    type: 'postgres',
                    host: config.get('DB_HOST'),
                    username: config.get('DB_USERNAME'),
                    password: config.get('DB_PASSWORD'),
                    database: config.get('DB_DATABASE'),
                    port: config.get('DB_PORT'),
                    autoLoadEntities: true,
                    synchronize: true,
                })
            }),
            ClaimsModule,
            ServeStaticModule.forRoot({
                rootPath: join(currentDir, '..', 'public'),
            }),
            UserModule,
            UserPostgressModule,
            PostsModule,
            UploadsModule,
        ],
        controllers: [AppController, UploadsController],
        providers: [AppService, {
                provide: APP_GUARD,
                useClass: ThrottlerGuard
            }],
    }),
    __metadata("design:paramtypes", [])
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map