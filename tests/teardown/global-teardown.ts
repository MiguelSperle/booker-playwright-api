import { test as teardown } from '../../fixtures';
import { getTestExecutionTag } from '../../configuration';
import { Authorization } from '../../api/base-client';

teardown('sweep test run data', async ({ cm, token }) => {
    const authorization: Authorization = { token };

    const response = await cm.onBookingClient().getBookings({ lastname: getTestExecutionTag() });

    const data: { bookingid: number; }[] = await response.json();

    for (const { bookingid } of data) await cm.onBookingClient().delete(bookingid, authorization);

    console.log(`[api-tests] sweeper deleted ${data.length} booking(s) tagged ${getTestExecutionTag()}`);
});