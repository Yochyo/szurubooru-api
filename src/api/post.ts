import type {Fields, Path, Payload, Response, Version, Upload, ImageSearchResult} from "../types/general.ts";
import type {Instance, PagedSearchResult, PagedSearchResultQuery} from "../types/utils.ts";
import { sendRawRequest } from "./base.ts";
import type {Post} from "../types/post.ts";

type CreatePostDTO = Pick<Post, 'tags' | 'safety'> & Partial<Pick<Post, 'source' | 'relations' | 'notes' | 'flags'>> & { anonymous: boolean };
type UpdatePostDTO = Partial<Pick<Post, 'tags' | 'safety' | 'source' | 'relations' | 'notes' | 'flags'>>;

export const getPosts = async <F extends keyof Post>(instance: Instance, args: Fields<Post, F> & PagedSearchResultQuery = {}): Promise<PagedSearchResult<Post, F>> => {
    return await sendRawRequest(instance, 'posts', 'GET', args);
}

export const createPost = async <F extends keyof Post>(instance: Instance, args: Fields<Post, F> & Payload<CreatePostDTO> & Upload<'content' | 'thumbnail'>): Promise<Response<Post, F>> => {
    return await sendRawRequest(instance, 'posts', 'POST', args);
}

export const updatePost = async <F extends keyof Post>(instance: Instance, args: Fields<Post, F> & Payload<UpdatePostDTO> & Path<'id'> & Version & Partial<Upload<'content' | 'thumbnail'>>): Promise<Response<Post, F>> => {
    return await sendRawRequest(instance, `posts/${args.path.id}`, 'PUT', args);
}

export const getPost = async <F extends keyof Post>(instance: Instance, args: Fields<Post, F> & Path<'id'> & PagedSearchResultQuery): Promise<Post> => {
    return await sendRawRequest(instance, `posts/${args.path.id}`, 'GET', args);
}

export const getPostAround = async <F extends keyof Post>(instance: Instance, args: Path<'id'>): Promise<{ prev: Response<Post, F>; next: Response<Post, F> }> => {
    return await sendRawRequest(instance, `posts/${args.path.id}/around`, 'GET', args);
}

export const deletePost = async (instance: Instance, args: Path<'id'> & Version): Promise<object> => {
    return await sendRawRequest(instance, `posts/${args.path.id}`, 'DELETE', {});
}

export const mergePosts = async <F extends keyof Post>(instance: Instance, args: Payload<{ removeVersion: number; mergeToVersion: number; remove: string; mergeTo: string; replaceContent: boolean }>): Promise<Response<Post, F>> => {
    return await sendRawRequest(instance, 'post-merge', 'POST', args);
}

export const ratePost = async <F extends keyof Post>(instance: Instance, args: Path<'id'> & Payload<{ score: -1 | 0 | 1 }>): Promise<Response<Post, F>> => {
    return await sendRawRequest(instance, `post/${args.path.id}/score`, 'PUT', args);
}

export const favoritePost = async <F extends keyof Post>(instance: Instance, args: Path<'id'>): Promise<Response<Post, F>> => {
    return await sendRawRequest(instance, `post/${args.path.id}/favorite`, 'POST', args);
}

export const unfavoritePost = async <F extends keyof Post>(instance: Instance, args: Path<'id'>): Promise<Response<Post, F>> => {
    return await sendRawRequest(instance, `post/${args.path.id}/favorite`, 'DELETE', args);
}

export const getFeaturedPost = async <F extends keyof Post>(instance: Instance, args: Fields<Post, F> = {}): Promise<Response<Post, F> | null> => {
    return await sendRawRequest(instance, 'featured-post', 'GET', args);
}

export const setFeaturedPost = async <F extends keyof Post>(instance: Instance, args: Payload<{ id: number }>): Promise<Response<Post, F>> => {
    return await sendRawRequest(instance, 'featured-post', 'POST', args);
}

export const reverseImageSearch = async <F extends keyof Post>(instance: Instance, args: Upload<'content'>): Promise<ImageSearchResult<F>> => {
    return await sendRawRequest(instance, 'posts/reverse-search', 'POST', args);
}