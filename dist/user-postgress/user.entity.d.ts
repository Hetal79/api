import { PostEntity } from "../posts/post.entity.js";
import type { Relation } from 'typeorm';
export declare class UserEntity {
    id: number;
    name: string;
    email: string;
    password: string;
    role: string;
    createdAt: Date;
    updatedAt: Date;
    posts: Relation<PostEntity[]>;
}
