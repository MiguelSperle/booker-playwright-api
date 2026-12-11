import { APIRequestContext, APIResponse } from '@playwright/test';
import { Booking } from '../data/booking';

/**
 * Responsabilidade: saber como chamar os endpoints de autenticação
 * (método, URL, body e headers) e devolver a resposta como APIResponse.
 *
 * Não faz asserções nem interpreta o resultado. O que é esperado
 * (status, conteúdo, mensagens de erro) fica nos testes. Quando a
 * API muda, este arquivo muda. Quando o comportamento esperado muda,
 * são os testes que mudam.
**/

const authenticationHeaders = (token?: string): Record<string, string> => {
    return token ? { Cookie: `token=${token}` } : {};
};

export class BookingClient {
    constructor(private readonly request: APIRequestContext) { }

    create(booking: Booking): Promise<APIResponse> {
        return this.request.post('/booking', { data: booking });
    }

    delete(bookingId: number, token?: string): Promise<APIResponse> {
        return this.request.delete(`/booking/${bookingId}`, { headers: authenticationHeaders(token) });
    }

    getBookings(filters?: { firstname: string; lastname: string; checkin?: string; checkout?: string; }): Promise<APIResponse> {
        return this.request.get('/booking', { params: filters });
    }

    getBooking(id: number): Promise<APIResponse> {
        return this.request.get(`/booking/${id}`);
    }
}