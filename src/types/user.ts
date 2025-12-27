export interface User {
    version: number;
    name: string;
    email: string | false | null;
    rank: UserRank;
    lastLoginTime: string;
    creationTime: string;
    avatarStyle: 'gravatar' | 'manual';
    avatarUrl: string;
    commentCount: number;
    uploadedPostCount: number;
    likedPostCount: number;
    dislikedPostCount: number;
    favoritePostCount: number;
}

export type MicroUser = Pick<User, 'name' | 'avatarUrl'>;

export type UserRank = 'restricted' | 'regular' | 'power' | 'moderator' | 'administrator';