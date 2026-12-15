import { APIRequestContext, APIResponse } from '@playwright/test';
import { Credentials } from '../data/user';

/**
 * Responsabilidade: saber como chamar os endpoints de autenticação
 * (método, URL, body e headers) e devolver a resposta como APIResponse.
 *
 * Não faz asserções nem interpreta o resultado. O que é esperado
 * (status, conteúdo, mensagens de erro) fica nos testes. Quando a
 * API muda, este arquivo muda. Quando o comportamento esperado muda,
 * são os testes que mudam.
**/

export type Authentication = { token: string } | 'none';

export const authenticationHeaders = (authentication: Authentication): Record<string, string> => {
    if (authentication === 'none') return {};
    return { Cookie: `token=${authentication.token}` };
};

export class AuthenticationClient {
    constructor(private readonly request: APIRequestContext) { }

    authenticate(credentials: Credentials): Promise<APIResponse> {
        return this.request.post('/auth', { data: credentials });
    }

    async getToken(credentials: Credentials): Promise<string> {
        const response = await this.authenticate(credentials);
        const data: { token: string } = await response.json();

        return data.token;
    }
}