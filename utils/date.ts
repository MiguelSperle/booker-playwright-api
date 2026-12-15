export const formatDate = (date: Date): string => {
    return date.toISOString().slice(0, 10);
};

export const subtractDaysFromDate = (date: string, days: number): string => {
    const transformedDate: Date = new Date(date);
    transformedDate.setUTCDate(transformedDate.getUTCDate() - days);
    return formatDate(transformedDate);
};

export const addDaysToDate = (date: string, days: number): string => {
    const transformedDate: Date = new Date(date);
    transformedDate.setUTCDate(transformedDate.getUTCDate() + days);
    return formatDate(transformedDate);
};