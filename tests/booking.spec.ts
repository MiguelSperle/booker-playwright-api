import { test, expect } from '../fixtures';
import { Booking, booking } from '../data/booking';

test.describe('API Tests - Booking', () => {
    test('should create a booking', { tag: '@smoke' }, async ({ cm }) => {
        const response = await cm.onBookingClient().create(booking);

        expect(response.status()).toBe(200);

        const data: { bookingid: number; booking: Booking; } = await response.json();

        expect(data.bookingid).toBeGreaterThan(0);
        expect(data.booking).toEqual(booking);
    });

    test('should delete a booking', { tag: '@smoke' }, async ({ cm, bookingid, token }) => {
        const response = await cm.onBookingClient().delete(bookingid, token);

        expect(response.status()).toBe(201);
        expect(await response.text()).toBe('Created');
    });
});