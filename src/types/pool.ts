import type {MicroPost} from "./post.ts";

export interface PoolCategory {
    version: number;
    name: string;
    color: string;
    usages: number;
    default: boolean;
}

export interface Pool {
    version: number;
    id: number;
    names: string[];
    category: string;
    posts: MicroPost[];
    creationTime: string;
    lastEditTime: string;
    postCount: number;
    description: string;
}

export type MicroPool = Pick<Pool, 'id' | 'names' | 'category' | 'description' | 'postCount'>;