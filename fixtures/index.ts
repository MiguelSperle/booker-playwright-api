import { test as base } from '@playwright/test';
import { ClientManager } from '../api/manager/client-manager';
import { user } from '../data/user';
import { type Booking, buildBooking } from '../data/booking-factory';
import { type Tracker, useTracker } from './tracker';

type TestFixtures = {
    cm: ClientManager;
    token: string;
    bookingTracker: Tracker;
    bookingCreated: { id: number; booking: Booking; };
};

export const test = base.extend<TestFixtures>({
    cm: async ({ request }, use) => {
        await use(new ClientManager(request));
    },

    token: async ({ cm }, use) => {
        await use(await cm.onAuthenticationClient().getToken(user.credentials));
    },

    bookingTracker: async ({ cm, token }, use) => {
        await useTracker(use, (id) => cm.onBookingClient().delete(id, { token }));
    },

    bookingCreated: async ({ cm, bookingTracker }, use) => {
        const response = await cm.onBookingClient().create(buildBooking());

        const data: { bookingid: number; booking: Booking } = await response.json();

        bookingTracker.track(data.bookingid);

        await use({ id: data.bookingid, booking: data.booking });
    }
});

export { expect } from '@playwright/test';