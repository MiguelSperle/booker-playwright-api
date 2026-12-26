import { test, expect } from '../fixtures';
import { user } from '../data/user';

test.describe('API Tests - Authentication', () => {
    test('should authenticate the user', { tag: '@smoke' }, async ({ cm }) => {
        const response = await cm.onAuthenticationClient().authenticate(user.credentials);

        expect(response.status()).toBe(200);

        const data: { token: string } = await response.json();

        expect(typeof data.token).toBe('string');
        expect(data.token.length).toBeGreaterThan(0);
    });

    const emptyAuthenticationFields: {
        scenario: string; username: string; password: string;
    }[] = [
            { scenario: 'all fields are empty', username: '', password: '' },
            { scenario: 'the "username" field is empty', username: '', password: user.credentials.username },
            { scenario: 'the "password" field is empty', username: user.credentials.username, password: '' }
        ];

    for (const { scenario, username, password } of emptyAuthenticationFields) {
        test(`should return an error when trying to authenticate the user when ${scenario}`, async ({ cm }) => {
            const response = await cm.onAuthenticationClient().authenticate({ username, password });

            expect(response.status()).toBe(200);

            const data: { reason: string } = await response.json();

            expect(data.reason).toBe('Bad credentials');
        });
    }

    const incorrectAuthenticationCredentials: {
        scenario: string; username: string; password: string;
    }[] = [
            { scenario: 'an incorrect password', username: user.credentials.username, password: 'incorrect_password' },
            { scenario: 'an incorrect username', username: 'incorrect_username', password: user.credentials.password },
            { scenario: 'an incorrect username and password', username: 'incorrect_username', password: 'incorrect_password' }
        ];

    for (const { scenario, username, password } of incorrectAuthenticationCredentials) {
        test(`should return an error when trying to authenticate the user with ${scenario}`, async ({ cm }) => {
            const response = await cm.onAuthenticationClient().authenticate({ username, password });

            expect(response.status()).toBe(200);

            const data: { reason: string } = await response.json();

            expect(data.reason).toBe('Bad credentials');
        });
    }
});