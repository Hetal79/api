import { UserEntity } from "../user-postgress/user.entity.js";
import type { Relation } from 'typeorm';
export declare class PostEntity {
    id: number;
    title: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
    user: Relation<UserEntity>;
}
