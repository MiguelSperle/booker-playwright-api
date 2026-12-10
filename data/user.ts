export type Credentials = {
    username: string;
    password: string;
};

type User = {
    credentials: Credentials;
};

export const user: User = {
    credentials: {
        username: 'admin',
        password: 'password123'
    }
};