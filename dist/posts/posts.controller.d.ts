import { PostsService } from './posts.service.js';
import { CreatePostDto } from './createPost.dto.js';
export declare class PostsController {
    private readonly postsService;
    constructor(postsService: PostsService);
    createPost(createPostDto: CreatePostDto): Promise<{
        message: string;
        data: import("./post.entity.js").PostEntity;
        success: boolean;
    }>;
    getPosts(userId: number): Promise<import("./post.entity.js").PostEntity[]>;
    getAllPosts(): Promise<import("./post.entity.js").PostEntity[]>;
}
