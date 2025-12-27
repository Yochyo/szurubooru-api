import type {Instance} from "./src/types/utils.ts";
import {createTagCategory, getTagCategories, updateTagCategory} from "./src/api/tag-category.ts";

// const token = `Basic ${btoa(`admin:habdichlieb`)}`;
// const hostname = 'localhost:8080/api';
//
// const res = await fetch(`${hostname}/tag-categories`, {
//     method: 'GET',
//     headers: {
//         'Content-Type': 'application/json',
//         Accept: 'application/json',
//         Authorization: token
//     }
// })
// const body = await res?.body?.json()
// console.log(res)
// console.log(body)

const instance: Instance = {
    host: 'localhost:8080/api',
    authHeader: `Basic ${btoa(`admin:habdichlieb`)}`
}

// const getRes = await getTagCategories(instance)
// const createRes = await createTagCategory(instance, {payload: {name: 'test', color: 'red', order: 2}})
const updateRes = await updateTagCategory(instance, {payload: {name: 'test2', color: 'green', order: 2, version: 2}, path: {name: 'test'}})
console.log(updateRes)