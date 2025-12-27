import type {TagCategory} from "../types/tagCategory.ts";
import type {Fields, Path, Payload, Response, Version} from "../types/general.ts";
import type {Instance, UnpagedSearchResult} from "../types/utils.ts";
import {sendRawRequest} from "./base.ts";

type CreateTagCategoryDTO = Pick<TagCategory, 'name' | 'color' | 'order'>;
type UpdateTagCategoryDTO = Partial<Pick<TagCategory, 'name' | 'color' | 'order'>>

export const getTagCategories = async <F extends keyof TagCategory>(instance: Instance, args: Fields<TagCategory, F> = {}): Promise<UnpagedSearchResult<TagCategory, F>> => {
    return await sendRawRequest(instance, 'tag-categories', 'GET', args)
}

export const createTagCategory = async <F extends keyof TagCategory>(instance: Instance, args: Fields<TagCategory, F> & Payload<CreateTagCategoryDTO>): Promise<Response<TagCategory, F>> => {
    return await sendRawRequest(instance, 'tag-categories', 'POST', args)
}

export const updateTagCategory = async <F extends keyof TagCategory>(instance: Instance, args: Fields<TagCategory, F> & Payload<UpdateTagCategoryDTO> & Path<'name'> & Version): Promise<Response<TagCategory, F>> => {
    return await sendRawRequest(instance, `tag-category/${args.path.name}`, 'PUT', args)
}

export const getTagCategory = async <F extends keyof TagCategory>(instance: Instance, args: Fields<TagCategory, F> & Path<'name'>): Promise<Response<TagCategory, F>> => {
    return await sendRawRequest(instance, `tag-category/${args.path.name}`, 'GET', args)
}

export const deleteTagCategory = async <F extends keyof TagCategory>(instance: Instance, args: Path<'name'> & Version): Promise<object> => {
    return await sendRawRequest(instance, `tag-category/${args.path.name}`, 'DELETE', {});
}

export const setDefaultTagCategory = async <F extends keyof TagCategory>(instance: Instance, args: Path<'name'>): Promise<object> => {
    return await sendRawRequest(instance, `tag-categories/${args.path.name}/default`, 'PUT', {});
}
