import { test as base } from '@playwright/test';
import { ClientManager } from '../api/manager/client-manager';
import { user } from '../data/user';
import { type Booking, buildBooking } from '../data/booking-factory';
import { type Authorization } from '../api/base-client';

type CleanupKind = 'booking';

type TestFixtures = {
    cm: ClientManager;
    token: string;
    cleanup: { add: (kind: CleanupKind, id: number) => void; };
    bookingCreated: { id: number; booking: Booking; };
};

export const test = base.extend<TestFixtures>({
    cm: async ({ request }, use) => {
        await use(new ClientManager(request));
    },

    token: async ({ cm }, use) => {
        await use(await cm.onAuthenticationClient().getToken(user.credentials));
    },

    cleanup: async ({ cm, token }, use) => {
        const pending: { kind: CleanupKind; id: number; }[] = [];

        await use({ add: (kind, id) => { pending.push({ kind, id }); } });

        const authorization: Authorization = { token };

        for (const { kind, id } of pending)
            try {
                if (kind === 'booking') await cm.onBookingClient().delete(id, authorization);
            } catch (error) {
                console.warn(`An error occurred when trying to delete the ${kind} with id ${id}`, error);
            }
    },

    bookingCreated: async ({ cm, token }, use) => {
        const response = await cm.onBookingClient().create(buildBooking());

        const data: { bookingid: number; booking: Booking } = await response.json();

        await use({ id: data.bookingid, booking: data.booking });

        const authorization: Authorization = { token };

        await cm.onBookingClient().delete(data.bookingid, authorization);
    }
});

export { expect } from '@playwright/test';