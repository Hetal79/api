var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PostEntity } from './post.entity.js';
import { Repository } from 'typeorm';
import { UserEntity } from '../user-postgress/user.entity.js';
let PostsService = class PostsService {
    postRepository;
    userRepository;
    constructor(postRepository, userRepository) {
        this.postRepository = postRepository;
        this.userRepository = userRepository;
    }
    async createPost(createPostDto) {
        const user = await this.userRepository.findOne({ where: { id: createPostDto.userId } });
        if (!user) {
            throw new NotFoundException(`User with ID ${createPostDto.userId} not found`);
        }
        const post = this.postRepository.create({
            title: createPostDto.title,
            content: createPostDto.content,
            user: user
        });
        await this.postRepository.save(post);
        return {
            message: 'Post created successfully',
            data: post,
            success: true
        };
    }
    async getPosts(userId) {
        const data = await this.postRepository.find({
            where: { user: { id: userId } },
            relations: {
                user: true
            }
        });
        if (!data || data.length === 0) {
            throw new NotFoundException(`No posts found for user with ID ${userId}`);
        }
        return data;
    }
    async getallPosts() {
        const data = await this.postRepository.find({
            relations: {
                user: true
            }
        });
        if (!data || data.length === 0) {
            throw new NotFoundException(`No posts found`);
        }
        return data;
    }
};
PostsService = __decorate([
    Injectable(),
    __param(0, InjectRepository(PostEntity)),
    __param(1, InjectRepository(UserEntity)),
    __metadata("design:paramtypes", [Repository,
        Repository])
], PostsService);
export { PostsService };
//# sourceMappingURL=posts.service.js.map