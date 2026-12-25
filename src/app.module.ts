import { Inject, Module } from '@nestjs/common';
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

const environment = process.env.NODE_ENV ||'development'
@Module({
  imports: [
    ThrottlerModule.forRoot([{
      ttl:60000,
      limit:10
    }]),
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'api',
    }),
    // ObserveInstrument,
    LearningModule,
    ConfigModule.forRoot({isGlobal:true,
      envFilePath:[`.env.${environment}`,".env"]
    }),
    // MongooseModule.forRoot(process.env.MONGO_URI ?? 'mongodb://localhost:27017/nest'),
    MongooseModule.forRootAsync({
      inject:[ConfigService],
      useFactory:(config:ConfigService)=>({
         uri: config.get<string>('MONGO_URI'),
      })
    }),
    // MongooseModule.forRoot('mongodb+srv://hetalkalaswa_db_user:c26EraiHw2GPPb63@cluster0.tyy8sjx.mongodb.net/'),
    // TypeOrmModule.forRoot({
    //   type: 'postgres',
    //   host: process.env.POSTGRES_HOST,
    //   port: Number(process.env.POSTGRES_PORT) ,
    //   username: process.env.POSTGRES_USER,
    //   password: process.env.POSTGRES_PASSWORD,
    //   database: process.env.POSTGRES_DB,
    //   autoLoadEntities: true,
    //   synchronize: true, // Set to false in production
    // }),
    TypeOrmModule.forRootAsync({ //forRootAsync - allows typeom module to configure dependency injection
      inject:[ConfigService],
      useFactory:(config:ConfigService)=>({
        type:'postgres' as const,
        host:config.get<string>('DB_HOST'),
        username:config.get<string>('DB_USERNAME'),
        password:config.get<string>('DB_PASSWORD'),
        database:config.get<string>('DB_DATABASE'),
        port:config.get<number>('DB_PORT'),
        autoLoadEntities: true,
        synchronize: true,
      })
    }),
    ClaimsModule,
    // ServeStaticModule.forRoot( //forRoot - configure module
    //   // {rootPath:join(__dirname,'..','public')}
    //   {rootPath: join(process.cwd(), 'public'),}
    // )
    ServeStaticModule.forRoot({
      rootPath: join(currentDir, '..', 'public'),
    }),
    UserModule,
    UserPostgressModule,
    PostsModule,
    UploadsModule,
    
  ],
  controllers: [AppController, UploadsController],
  providers: [AppService,{
    provide:APP_GUARD,
    useClass:ThrottlerGuard
  }],
})
export class AppModule {
  constructor() {
  
  }
  configure(consumer: any) {
    consumer.apply(LoggerMiddleware).forRoutes('*'); // apply middleware for all routes
  }
  
}
