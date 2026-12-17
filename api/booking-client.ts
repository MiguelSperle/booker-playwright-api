import { APIResponse } from '@playwright/test';
import { Authorization, BaseClient } from './base-client';
import type { Booking } from '../data/booking-factory';

/**
 * Responsabilidade: saber como chamar os endpoints de autenticação
 * (método, URL, body e headers) e devolver a resposta como APIResponse.
 *
 * Não faz asserções nem interpreta o resultado. O que é esperado
 * (status, conteúdo, mensagens de erro) fica nos testes. Quando a
 * API muda, este arquivo muda. Quando o comportamento esperado muda,
 * são os testes que mudam.
**/

export class BookingClient extends BaseClient {
    create(booking: Booking): Promise<APIResponse> {
        return this.request.post('/booking', { data: booking });
    }

    delete(id: number, authorization: Authorization): Promise<APIResponse> {
        return this.request.delete(`/booking/${id}`, { headers: this.authorizationHeaders(authorization) });
    }

    getBookings(filters?: { firstname?: string; lastname?: string; checkin?: string; checkout?: string; }): Promise<APIResponse> {
        return this.request.get('/booking', { params: filters });
    }

    getBooking(id: number): Promise<APIResponse> {
        return this.request.get(`/booking/${id}`);
    }

    partiallyUpdate(id: number, authorization: Authorization, changes?: { totalprice: number; additionalneeds: string; }): Promise<APIResponse> {
        return this.request.patch(`/booking/${id}`, { data: changes, headers: this.authorizationHeaders(authorization) });
    }

    completelyUpdate(id: number, authorization: Authorization, changes?: Booking): Promise<APIResponse> {
        return this.request.put(`/booking/${id}`, { data: changes, headers: this.authorizationHeaders(authorization) });
    }
}