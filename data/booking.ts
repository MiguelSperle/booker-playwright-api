export type Booking = {
    firstname: string;
    lastname: string;
    totalprice: number;
    depositpaid: boolean;
    bookingdates: {
        checkin: string;
        checkout: string;
    };
    additionalneeds: string;
};

export const booking: Booking = {
    firstname: 'Maria',
    lastname: 'Silva',
    totalprice: 2500,
    depositpaid: false,
    bookingdates: {
        checkin: '2026-12-20',
        checkout: '2026-12-27',
    },
    additionalneeds: 'Café da manhã',
};