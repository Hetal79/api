import { Module } from '@nestjs/common';
import { PostsController } from './posts.controller.js';
import { PostsService } from './posts.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostEntity } from './post.entity.js';
import { UserEntity } from '../user-postgress/user.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([PostEntity, UserEntity])],
  controllers: [PostsController],
  providers: [PostsService],
  exports:[TypeOrmModule]
})
export class PostsModule {}
