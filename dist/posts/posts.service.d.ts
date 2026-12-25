import { CreatePostDto } from './createPost.dto.js';
import { PostEntity } from './post.entity.js';
import { Repository } from 'typeorm';
import { UserEntity } from '../user-postgress/user.entity.js';
export declare class PostsService {
    private readonly postRepository;
    private readonly userRepository;
    constructor(postRepository: Repository<PostEntity>, userRepository: Repository<UserEntity>);
    createPost(createPostDto: CreatePostDto): Promise<{
        message: string;
        data: PostEntity;
        success: boolean;
    }>;
    getPosts(userId: number): Promise<PostEntity[]>;
    getallPosts(): Promise<PostEntity[]>;
}
