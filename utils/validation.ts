export const validateEnvironmentVariable = (name: string, value: string | undefined): string => {
    if (!value) throw new Error(`The ${name} environment variable is not set`);
    return value;
};