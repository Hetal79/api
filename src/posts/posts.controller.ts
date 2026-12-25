import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { PostsService } from './posts.service.js';
import { CreatePostDto } from './createPost.dto.js';

@Controller('posts')
export class PostsController {

    constructor(private readonly postsService: PostsService) {}
    @Post()
    async createPost(@Body() createPostDto: CreatePostDto) {
        return this.postsService.createPost(createPostDto);
    }

    @Get('/getPosts/:userId')
    async getPosts(@Param('userId') userId: number) {
        return this.postsService.getPosts(userId);
    }

    @Get('/getAllPosts')
    async getAllPosts() {
        return this.postsService.getallPosts();
    }
}
