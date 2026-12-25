import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './createPost.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { PostEntity } from './post.entity.js';
import { Repository } from 'typeorm';
import { UserEntity } from '../user-postgress/user.entity.js';

@Injectable()
export class PostsService {

    constructor(@InjectRepository(PostEntity) private readonly postRepository: Repository<PostEntity>,
        @InjectRepository(UserEntity) private readonly userRepository: Repository<UserEntity>) { }


    async createPost(createPostDto: CreatePostDto) {
        // Logic to create a post using the provided DTO
        // This is where you would typically interact with your database or repository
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

    async getPosts(userId: number) {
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

}
