import { APIRequestContext } from '@playwright/test';

export type Authorization = { token: string } | 'none';

export abstract class BaseClient {
    constructor(protected readonly request: APIRequestContext) { }

    protected authorizationHeaders(authorization: Authorization): Record<string, string> {
        if (authorization === 'none') return {};
        return { Cookie: `token=${authorization.token}` };
    }
}