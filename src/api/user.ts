import type {User} from "../types/user.ts";
import type {Fields, Path, Payload, Response, Upload, Version} from "../types/general.ts";
import type {Instance, PagedSearchResult} from "../types/utils.ts";
import {sendRawRequest} from "./base.ts";

type CreateUserDTO = Pick<User, 'name'> & { password: string } & Partial<Pick<User, 'email' | 'rank' | 'avatarStyle'>>;
type UpdateUserDTO = Partial<Pick<User, 'name' | 'email' | 'rank' | 'avatarStyle'>> & { password?: string };

type PagedSearchResultQuery = { offset?: number; limit?: number; query?: string };

export const getUsers = async <F extends keyof User>(instance: Instance, args: Fields<User, F> & PagedSearchResultQuery = {}): Promise<PagedSearchResult<User, F>> => {
    return await sendRawRequest(instance, 'users', 'GET', args);
}

export const createUser = async <F extends keyof User>(instance: Instance, args: Fields<User, F> & Payload<CreateUserDTO> & Upload<'avatar'>): Promise<Response<User, F>> => {
    return await sendRawRequest(instance, 'users', 'POST', args);
}

export const updateUser = async <F extends keyof User>(instance: Instance, args: Fields<User, F> & Payload<UpdateUserDTO> & Path<'name'> & Upload<'avatar'> & Version): Promise<Response<User, F>> => {
    return await sendRawRequest(instance, `user/${args.path.name}`, 'PUT', args);
}

export const getUser = async <F extends keyof User>(instance: Instance, args: Fields<User, F> & Path<'name'>): Promise<Response<User, F>> => {
    return await sendRawRequest(instance, `user/${args.path.name}`, 'GET', args);
}

export const deleteUser = async (instance: Instance, args: Path<'name'> & Version): Promise<object> => {
    return await sendRawRequest(instance, `user/${args.path.name}`, 'DELETE', {});
}