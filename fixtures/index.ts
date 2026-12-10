import { test as base } from '@playwright/test';
import { ClientManager } from '../api/manager/client-manager';
import { user } from '../data/user';
import { booking } from '../data/booking';

type TestFixtures = {
    cm: ClientManager;
    token: string;
    bookingid: number;
};

export const test = base.extend<TestFixtures>({
    cm: async ({ request }, use) => {
        await use(new ClientManager(request));
    },

    token: async ({ cm }, use) => {
        await use(await cm.onAuthenticationClient().getToken(user.credentials));
    },

    bookingid: async ({ cm }, use) => {
        const response = await cm.onBookingClient().create(booking);

        const data: { bookingid: number } = await response.json();

        await use(data.bookingid);
    }
});

export { expect } from '@playwright/test';