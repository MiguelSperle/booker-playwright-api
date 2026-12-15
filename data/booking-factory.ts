import { faker } from '@faker-js/faker';
import { formatDate } from '../utils/date';

export type Booking = {
    firstname: string;
    lastname: string;
    totalprice: number;
    depositpaid: boolean;
    bookingdates: { checkin: string; checkout: string; };
    additionalneeds: string;
};

const buildBookingDate = (): { checkin: string; checkout: string; } => {
    const checkin: Date = faker.date.future({ years: 1 });
    const checkout: Date = faker.date.soon({ days: 14, refDate: checkin });

    return { checkin: formatDate(checkin), checkout: formatDate(checkout) };
};

export const buildBooking = (overrides: Partial<Booking> = {}): Booking => ({
    firstname: `${faker.person.firstName()}${faker.string.alphanumeric({ length: 6, casing: 'lower' })}`,
    lastname: faker.person.lastName(),
    totalprice: faker.number.int({ min: 100, max: 5000 }),
    depositpaid: faker.datatype.boolean(),
    bookingdates: buildBookingDate(),
    additionalneeds: faker.helpers.arrayElement(['Breakfast', 'Late checkout', 'Airport transfer', 'Extra bed']),
    ...overrides
});