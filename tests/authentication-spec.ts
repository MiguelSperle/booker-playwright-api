import { test, expect } from '../fixtures';
import { type Credentials, user } from '../data/user';

test.describe('API Tests - Authentication', () => {
    test('should authenticate the user', { tag: '@smoke' }, async ({ cm }) => {
        const response = await cm.onAuthenticationClient().authenticate(user.credentials);

        expect(response.status()).toBe(200);

        const data: { token: string } = await response.json();

        expect(typeof data.token).toBe('string');
        expect(data.token.length).toBeGreaterThan(0);
    });

    const emptyAuthenticationFields: { scenario: string; credentials: Credentials; }[] = [
        { scenario: 'all fields are empty', credentials: { username: '', password: '' } },
        { scenario: 'the "username" field is empty', credentials: { username: '', password: user.credentials.username } },
        { scenario: 'the "password" field is empty', credentials: { username: user.credentials.username, password: '' } }
    ];

    for (const { scenario, credentials } of emptyAuthenticationFields) {
        test(`should return an error when trying to authenticate the user when ${scenario}`, async ({ cm }) => {
            const response = await cm.onAuthenticationClient().authenticate(credentials);

            expect(response.status()).toBe(200);

            const data: { reason: string } = await response.json();

            expect(data.reason).toBe('Bad credentials');
        });
    }

    const incorrectAuthenticationCredentials: { scenario: string; credentials: Credentials; }[] = [
        { scenario: 'an incorrect password', credentials: { username: user.credentials.username, password: 'incorrect_password' } },
        { scenario: 'an incorrect username', credentials: { username: 'incorrect_username', password: user.credentials.password } },
        { scenario: 'an incorrect username and password', credentials: { username: 'incorrect_username', password: 'incorrect_password' } }
    ];

    for (const { scenario, credentials } of incorrectAuthenticationCredentials) {
        test(`should return an error when trying to authenticate the user with ${scenario}`, async ({ cm }) => {
            const response = await cm.onAuthenticationClient().authenticate(credentials);

            expect(response.status()).toBe(200);

            const data: { reason: string } = await response.json();

            expect(data.reason).toBe('Bad credentials');
        });
    }
});