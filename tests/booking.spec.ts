import { test, expect } from '../fixtures';
import { Booking, booking } from '../data/booking';

test.describe('API Tests - Booking', () => {
    test('should create a booking', { tag: '@smoke' }, async ({ cm, bookingTracker }) => {
        const response = await cm.onBookingClient().create(booking);

        expect(response.status()).toBe(200);

        const data: { bookingid: number; booking: Booking; } = await response.json();

        bookingTracker.track(data.bookingid);

        expect(data.bookingid).toBeTruthy();
        expect(data.booking).toEqual(booking);
    });

    test('should get booking by unique identifier', { tag: '@smoke' }, async ({ cm, bookingCreated }) => {
        const response = await cm.onBookingClient().getBooking(bookingCreated.bookingid);

        expect(response.status()).toBe(200);

        const data: Booking = await response.json();

        expect(data).toEqual(bookingCreated.booking);
    });

    test('should get bookings without any filtering', { tag: '@smoke' }, async ({ cm, bookingCreated }) => {
        const response = await cm.onBookingClient().getBookings();

        expect(response.status()).toBe(200);

        const data: { bookingid: number; }[] = await response.json();

        const bookingids: number[] = data.map(item => item.bookingid);

        expect(bookingids).toContain(bookingCreated.bookingid);
    });

    test('should delete a booking', { tag: '@smoke' }, async ({ cm, bookingCreated, token, bookingTracker }) => {
        const response = await cm.onBookingClient().delete(bookingCreated.bookingid, token);

        bookingTracker.untrack(bookingCreated.bookingid);

        expect(response.status()).toBe(201);
        expect(await response.text()).toBe('Created');
    });

    const invalidTokenCases: { scenario: string; token?: string; }[] = [
        { scenario: 'token is missing', token: undefined },
        { scenario: 'token is empty', token: '' },
        { scenario: 'token is invalid', token: 'invalid_token' }
    ];

    for (const { scenario, token } of invalidTokenCases) {
        test(`should return an error when trying to delete a booking when ${scenario}`, async ({ cm }) => {
            const response = await cm.onBookingClient().delete(77712, token);

            expect(response.status()).toBe(403);
            expect(await response.text()).toBe('Forbidden');
        });
    }
});