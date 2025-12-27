import type {Tag} from "../types/tag.ts";
import type {Fields, Path, Payload, Response, Version} from "../types/general.ts";
import type {Instance, PagedSearchResult, PagedSearchResultQuery} from "../types/utils.ts";
import {sendRawRequest} from "./base.ts";

type CreateTagDTO = Payload<Pick<Tag, 'names' | 'category'> & Partial<Pick<Tag, 'description' | 'implications' | 'suggestions'>>>;

const getTags = async <F extends keyof Tag>(instance: Instance, args: Fields<Tag, F> & PagedSearchResultQuery): Promise<PagedSearchResult<Tag, F>>  => {
    return await sendRawRequest(instance, `tags`, `GET`, args);
}

const createTag = async <F extends keyof Tag>(instance: Instance, args: Fields<Tag, F> & CreateTagDTO): Promise<Response<Tag, F>>  => {
    return await sendRawRequest(instance, `tags`, `POST`, args);
}

const updateTag = async <F extends keyof Tag>(instance: Instance, args: Fields<Tag, F> & Partial<CreateTagDTO> & Version & Path<'name'>): Promise<Response<Tag, F>>  => {
    return await sendRawRequest(instance, `tags/${args.path.name}`, `PUT`, args);
}

const getTag = async <F extends keyof Tag>(instance: Instance, args: Fields<Tag, F> & Path<'name'>): Promise<Response<Tag, F>>  => {
    return await sendRawRequest(instance, `tags/${args.path.name}`, `GET`, args);
}

const deleteTag = async (instance: Instance, args: Version & Path<'name'>): Promise<object>  => {
    return await sendRawRequest(instance, `tags/${args.path.name}`, `DELETE`, args);
}

const mergeTags = async <F extends keyof Tag>(instance: Instance, args: Payload<{ removeVersion: number; mergeToVersion: number; remove: string; mergeTo: string }>): Promise<Response<Tag, F>>  => {
    return await sendRawRequest(instance, `tag-merge`, `POST`, args);
}

const getTagSiblings = async <F extends keyof Tag>(instance: Instance, args: Fields<Tag, F> & Path<'name'>): Promise<{ results: Array<{ tag: Response<Tag, F>; occurrences: number }> }>  => {
    return await sendRawRequest(instance, `tag-siblings/${args.path.name}`, `GET`, args);
}