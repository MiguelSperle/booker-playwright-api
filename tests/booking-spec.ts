import { test, expect } from '../fixtures';
import { type Booking, buildBooking } from '../data/booking-factory';
import { subtractDaysFromDate, addDaysToDate } from '../utils/date';
import type { Authorization } from '../api/base-client';

test.describe('API Tests - Booking', () => {
    test('should create a booking', { tag: '@smoke' }, async ({ cm, cleanup }) => {
        const booking: Booking = buildBooking();

        const response = await cm.onBookingClient().create(booking);

        expect(response.status()).toBe(200);

        const data: { bookingid: number; booking: Booking; } = await response.json();

        cleanup.add('booking', data.bookingid);

        expect(typeof data.bookingid).toBe('number');
        expect(data.bookingid).toBeGreaterThan(0);
        expect(data.booking).toEqual(booking);
    });

    test('should get booking by unique identifier', { tag: '@smoke' }, async ({ cm, cleanup, bookingCreated }) => {
        const { id, booking } = bookingCreated;

        const response = await cm.onBookingClient().getBooking(id);

        expect(response.status()).toBe(200);
        
        const data: Booking = await response.json();

        expect(data).toEqual(booking);
    });

    test('should return an error when trying to get a booking using a non-existent identifier', async ({ cm }) => {
        const response = await cm.onBookingClient().getBooking(99901);

        expect(response.status()).toBe(404);
        expect(await response.text()).toBe('Not Found');
    });

    test('should get bookings without using any filter options', { tag: '@smoke' }, async ({ cm, bookingCreated }) => {
        const { id } = bookingCreated;

        const response = await cm.onBookingClient().getBookings();

        expect(response.status()).toBe(200);

        const data: { bookingid: number; }[] = await response.json();

        const bookingids: number[] = data.map(item => item.bookingid);

        expect(bookingids).toContain(id);
    });

    test('should get filtered bookings using all available filter options', async ({ cm, bookingCreated }) => {
        const { id, booking } = bookingCreated;

        const response = await cm.onBookingClient().getBookings({
            firstname: booking.firstname,
            lastname: booking.lastname,
            checkin: subtractDaysFromDate(booking.bookingdates.checkin, 1),
            checkout: addDaysToDate(booking.bookingdates.checkout, 1)
        });

        expect(response.status()).toBe(200);

        const data: { bookingid: number; }[] = await response.json();

        const bookingids: number[] = data.map(item => item.bookingid);

        expect(bookingids).toEqual([id]);
    });

    test('should delete a booking', { tag: '@smoke' }, async ({ cm, bookingCreated, token }) => {
        const authorization: Authorization = { token };

        const { id } = bookingCreated;

        const response = await cm.onBookingClient().delete(id, authorization);

        expect(response.status()).toBe(201);
        expect(await response.text()).toBe('Created');
    });

    test('should partially update a booking', { tag: '@smoke' }, async ({ cm, bookingCreated, token }) => {
        const { id } = bookingCreated;

        const authorization: Authorization = { token };

        const changes: { totalprice: number; additionalneeds: string; } = { totalprice: 1750, additionalneeds: 'Parking' };

        const response = await cm.onBookingClient().partiallyUpdate(id, authorization, changes);

        expect(response.status()).toBe(200);

        const data: Booking = await response.json();

        expect(data.totalprice).toBe(changes.totalprice);
        expect(data.additionalneeds).toBe(changes.additionalneeds);
    });

    test('should completely update a booking', { tag: '@smoke' }, async ({ cm, bookingCreated, token }) => {
        const { id } = bookingCreated;

        const authorization: Authorization = { token };

        const changes: Booking = buildBooking();

        const response = await cm.onBookingClient().completelyUpdate(id, authorization, changes);

        expect(response.status()).toBe(200);

        const data: Booking = await response.json();

        expect(data).toEqual(changes);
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
            const response = await cm.onBookingClient().partiallyUpdate(77712, authorization);

            expect(response.status()).toBe(403);
            expect(await response.text()).toBe('Forbidden');
        });

        test(`should return an error when trying to completely update a booking ${scenario}`, async ({ cm }) => {
            const response = await cm.onBookingClient().completelyUpdate(77712, authorization);

            expect(response.status()).toBe(403);
            expect(await response.text()).toBe('Forbidden');
        });
    }
});