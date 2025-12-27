import type {MicroUser} from "./user.ts";
import type {Post} from "./post.ts";

export interface UserToken {
    user: MicroUser;
    token: string;
    note: string;
    enabled: true;
    expirationTime: string | null;
    version: number;
    creationTime: string;
    lastEditTime: string;
    lastUsageTime: string;
}

export interface Note {
    polygon: Array<[number, number]>;
    text: string;
}

export interface Comment {
    version: number;
    id: number;
    postId: number;
    user: MicroUser;
    text: string;
    creationTime: string;
    lastEditTime: string | null;
    score: number;
    ownScore: number;
}

// todo make data type safe https://github.com/microsoft/TypeScript/pull/47109
export interface Snapshot {
    operation: 'created' | 'modified' | 'deleted' | 'merged';
    user: MicroUser;
    time: string;
    type: 'tag' | 'tag_category' | 'post' | 'pool';
    id: string | number;
    data: any;
}

export interface Fields<T, F extends keyof T> {
    fields?: F[];
}

export interface Payload<T> {
    payload: T;
}

export interface Version {
    payload: { version: number };
}

export type Response<T, F extends keyof T> = Pick<T, F>;

export type Path<T extends string> = {
    path: {
        [K in T]: string | number;
    }
};

export interface Query<T extends object> {
    query: T;
}

export type Upload<T extends string> = {
    upload: {
        [K in `${T}Token`]: string;
    } | {
        [K in `${T}Url`]: string;
    } | {
        [K in T]: string;
    }
};

export interface ImageSearchResult<F extends keyof Post> {
    exactPost: F;
    similarPosts: Array<{
        post: F;
        distance: number;
    }>;
}