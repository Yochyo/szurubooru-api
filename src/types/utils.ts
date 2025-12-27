export interface PagedSearchResultQuery {
    offset?: number;
    limit?: number;
    query?: string;
}

export interface UnpagedSearchResult<T, F extends keyof T = keyof T> {
    results: Array<Pick<T, F>>;
}

export interface PagedSearchResult<T, F extends keyof T = keyof T> extends UnpagedSearchResult<T, F> {
    query: string;
    offset: number;
    limit: number;
    total: number;
}

export interface Instance {
    // example localhost:8080/api
    host: string
    authHeader?: string
}