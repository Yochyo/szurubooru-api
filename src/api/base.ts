import type {Instance} from "../types/utils.ts";

export const sendRawRequest = async <I, O>(instance: Instance, path: string, method: BunFetchRequestInit['method'], args: any) => {
    const params = new URLSearchParams()
    if(args.fields) {
        params.append("fields", args.fields.join(','))
    }

    const init: BunFetchRequestInit = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: instance.authHeader ?? '' //todo
        },
        body: args.payload ? JSON.stringify(args.payload) : undefined
    }

    const res = await fetch(`${instance.host}/${path}?${params}`, init)
    return await res.json() as O
//     todo seocnd method that returns the response instead
}