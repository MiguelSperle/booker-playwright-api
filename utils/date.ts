export const formatDate = (date: Date): string => {
    return date.toISOString().slice(0, 10);
};

export const subtractDays = (date: string, days: number): string => {
    const transformedDate: Date = new Date(date);
    transformedDate.setUTCDate(transformedDate.getUTCDate() - days);
    return formatDate(transformedDate);
};

export const addDays = (date: string, days: number): string => {
    const transformedDate: Date = new Date(date);
    transformedDate.setUTCDate(transformedDate.getUTCDate() + days);
    return formatDate(transformedDate);
};