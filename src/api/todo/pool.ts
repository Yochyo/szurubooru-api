import type { Fields, Path, Payload, Response, Version } from "../types/general.ts";
import type { Instance, PagedSearchResult, PagedSearchResultQuery } from "../types/utils.ts";
import { sendRawRequest } from "./base.ts";
import type { Pool } from "../types/pool.ts";

type CreatePoolDTO = Pick<Pool, 'names' | 'category'> & Partial<Pick<Pool, 'description' | 'posts'>>;
type UpdatePoolDTO = Partial<Pick<Pool, 'names' | 'category' | 'description' | 'posts'>>;

export const getPools = async <F extends keyof Pool>(instance: Instance, args: Fields<Pool, F> & PagedSearchResultQuery = {}): Promise<PagedSearchResult<Pool, F>> => {
    return await sendRawRequest(instance, 'pools', 'GET', args);
}

export const createPool = async <F extends keyof Pool>(instance: Instance, args: Fields<Pool, F> & Payload<CreatePoolDTO>): Promise<Response<Pool, F>> => {
    return await sendRawRequest(instance, 'pool', 'POST', args);
}

export const updatePool = async <F extends keyof Pool>(instance: Instance, args: Fields<Pool, F> & Payload<UpdatePoolDTO> & Path<'id'> & Version): Promise<Response<Pool, F>> => {
    return await sendRawRequest(instance, `pool/${args.path.id}`, 'PUT', args);
}

export const getPool = async <F extends keyof Pool>(instance: Instance, args: Fields<Pool, F> & Path<'id'>): Promise<Response<Pool, F>> => {
    return await sendRawRequest(instance, `pool/${args.path.id}`, 'GET', args);
}

export const deletePool = async (instance: Instance, args: Path<'name'> & Version): Promise<object> => {
    return await sendRawRequest(instance, `pool/${args.path.name}`, 'DELETE', args);
}

export const mergePools = async <F extends keyof Pool>(instance: Instance, args: Payload<{ removeVersion: number; mergeToVersion: number; remove: number; mergeTo: number }>): Promise<Response<Pool, F>> => {
    return await sendRawRequest(instance, 'pool-merge', 'POST', args);
}