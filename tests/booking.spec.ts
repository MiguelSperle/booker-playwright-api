import { test, expect } from '../fixtures';
import { Booking, buildBooking } from '../data/booking-factory';
import { daysBefore, daysAfter } from '../utils/date';

test.describe('API Tests - Booking', () => {
    test('should create a booking', { tag: '@smoke' }, async ({ cm, bookingTracker }) => {
        const booking: Booking = buildBooking();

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

    test('should return an error when trying to get a booking using a non-existent identifier', async ({ cm }) => {
        const response = await cm.onBookingClient().getBooking(99901);

        expect(response.status()).toBe(404);
        expect(await response.text()).toBe('Not Found');
    });

    test('should get bookings without using any filter options', { tag: '@smoke' }, async ({ cm, bookingCreated }) => {
        const response = await cm.onBookingClient().getBookings();

        expect(response.status()).toBe(200);

        const data: { bookingid: number; }[] = await response.json();

        const bookingids: number[] = data.map(item => item.bookingid);

        expect(bookingids).toContain(bookingCreated.bookingid);
    });

    test('should get filtered bookings using all available filter options', async ({ cm, bookingCreated }) => {
        const response = await cm.onBookingClient().getBookings({
            firstname: bookingCreated.booking.firstname,
            lastname: bookingCreated.booking.lastname,
            checkin: daysBefore(bookingCreated.booking.bookingdates.checkin, 1),
            checkout: daysAfter(bookingCreated.booking.bookingdates.checkout, 1)
        });

        expect(response.status()).toBe(200);

        const data: { bookingid: number; }[] = await response.json();

        const bookingids: number[] = data.map(item => item.bookingid);

        expect(bookingids).toEqual([bookingCreated.bookingid]);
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