import { test, expect } from '../fixtures';
import { type Booking, buildBooking } from '../data/booking-factory';
import { subtractDaysFromDate, addDaysToDate } from '../utils/date';
import type { Authorization } from '../api/base-client';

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
            checkin: subtractDaysFromDate(bookingCreated.booking.bookingdates.checkin, 1),
            checkout: addDaysToDate(bookingCreated.booking.bookingdates.checkout, 1)
        });

        expect(response.status()).toBe(200);

        const data: { bookingid: number; }[] = await response.json();

        const bookingids: number[] = data.map(item => item.bookingid);

        expect(bookingids).toEqual([bookingCreated.bookingid]);
    });

    test('should delete a booking', { tag: '@smoke' }, async ({ cm, bookingCreated, token, bookingTracker }) => {
        const response = await cm.onBookingClient().delete(bookingCreated.bookingid, { token });

        bookingTracker.untrack(bookingCreated.bookingid);

        expect(response.status()).toBe(201);
        expect(await response.text()).toBe('Created');
    });

    test('should partially update a booking', { tag: '@smoke' }, async ({ cm, bookingCreated, token }) => {
        const newTotalprice: number = 1750;
        const newAdditionalneeds: string = 'Parking';

        const response = await cm.onBookingClient().partiallyUpdate(bookingCreated.bookingid, { token }, {
            totalprice: newTotalprice, additionalneeds: newAdditionalneeds
        });

        expect(response.status()).toBe(200);

        const data: Booking = await response.json();

        expect(data.totalprice).toBe(newTotalprice);
        expect(data.additionalneeds).toBe(newAdditionalneeds);
    });

    const unauthorizedCases: { scenario: string; authorization: Authorization; }[] = [
        { scenario: 'without being authenticated', authorization: 'none' },
        { scenario: 'with an invalid token', authorization: { token: 'invalid_token' } }
    ];

    for (const { scenario, authorization } of unauthorizedCases) {
        test(`should return an error when trying to delete a booking ${scenario}`, async ({ cm }) => {
            const response = await cm.onBookingClient().delete(77712, authorization);

            expect(response.status()).toBe(403);
            expect(await response.text()).toBe('Forbidden');
        });

        test(`should return an error when trying to partially update a booking ${scenario}`, async ({ cm }) => {
            const response = await cm.onBookingClient().partiallyUpdate(77712, authorization, {
                totalprice: 0, additionalneeds: 'Anything'
            });

            expect(response.status()).toBe(403);
            expect(await response.text()).toBe('Forbidden');
        });
    }
});