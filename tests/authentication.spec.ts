import { test, expect } from '../fixtures';
import { user } from '../data/user';

test.describe('API Tests - Authentication', () => {
    test('should authenticate the user', { tag: '@smoke' }, async ({ cm }) => {
        const response = await cm.onAuthenticationClient().authenticate(user.credentials);

        expect(response.status()).toBe(200);

        const data: { token: string } = await response.json();

        expect(data.token).toBeTruthy();
    });
});