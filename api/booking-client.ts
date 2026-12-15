import { APIRequestContext, APIResponse } from '@playwright/test';
import { Booking } from '../data/booking-factory';
import { Authentication, authenticationHeaders } from './authentication-client';

/**
 * Responsabilidade: saber como chamar os endpoints de autenticação
 * (método, URL, body e headers) e devolver a resposta como APIResponse.
 *
 * Não faz asserções nem interpreta o resultado. O que é esperado
 * (status, conteúdo, mensagens de erro) fica nos testes. Quando a
 * API muda, este arquivo muda. Quando o comportamento esperado muda,
 * são os testes que mudam.
**/

export class BookingClient {
    constructor(private readonly request: APIRequestContext) { }

    create(booking: Booking): Promise<APIResponse> {
        return this.request.post('/booking', { data: booking });
    }

    delete(id: number, authentication: Authentication): Promise<APIResponse> {
        return this.request.delete(`/booking/${id}`, { headers: authenticationHeaders(authentication) });
    }

    getBookings(filters?: { firstname: string; lastname: string; checkin: string; checkout: string; }): Promise<APIResponse> {
        return this.request.get('/booking', { params: filters });
    }

    getBooking(id: number): Promise<APIResponse> {
        return this.request.get(`/booking/${id}`);
    }

    partiallyUpdate(id: number, authentication: Authentication, changes: { totalprice: number; additionalneeds: string; }): Promise<APIResponse> {
        return this.request.patch(`/booking/${id}`, { data: changes, headers: authenticationHeaders(authentication) });
    }
}