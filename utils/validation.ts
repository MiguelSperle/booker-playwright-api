export const validateBaseURL = (baseURL: string | undefined): string => {
    if (!baseURL) throw new Error('The baseURL is not configured');
    return baseURL;
};