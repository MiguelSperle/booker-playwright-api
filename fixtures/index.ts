import { test as base } from '@playwright/test';
import { ClientManager } from '../api/manager/client-manager';
import { user } from '../data/user';
import { Booking, booking } from '../data/booking';

type TestFixtures = {
    cm: ClientManager;
    token: string;
    bookingTracker: {
        track: (bookingid: number) => void;
        untrack: (bookingid: number) => void;
    };
    bookingCreated: { bookingid: number; booking: Booking; };
};

export const test = base.extend<TestFixtures>({
    cm: async ({ request }, use) => {
        await use(new ClientManager(request));
    },

    token: async ({ cm }, use) => {
        await use(await cm.onAuthenticationClient().getToken(user.credentials));
    },

    bookingTracker: async ({ cm, token }, use) => {
        const bookingidsCreated = new Set<number>();

        await use({
            track: (bookingid) => {
                bookingidsCreated.add(bookingid);
            },
            untrack: (bookingid) => {
                bookingidsCreated.delete(bookingid);
            }
        });

        for (const bookingidCreated of bookingidsCreated) {
            await cm.onBookingClient().delete(bookingidCreated, token);
        }
    },

    bookingCreated: async ({ cm, bookingTracker }, use) => {
        const response = await cm.onBookingClient().create(booking);

        const data: { bookingid: number; booking: Booking } = await response.json();

        bookingTracker.track(data.bookingid);

        await use({ bookingid: data.bookingid, booking: data.booking });
    }
});

export { expect } from '@playwright/test';