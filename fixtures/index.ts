import { test as base } from '@playwright/test';
import { ClientManager } from '../api/manager/client-manager';
import { user } from '../data/user';

type TestFixtures = {
    cm: ClientManager;
    token: string;
};

export const test = base.extend<TestFixtures>({
    cm: async ({ request }, use) => {
        await use(new ClientManager(request));
    },

    token: async ({ cm }, use) => {
        await use(await cm.onAuthenticationClient().getToken(user.credentials));
    }
});

export { expect } from '@playwright/test';