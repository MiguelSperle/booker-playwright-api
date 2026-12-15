import { APIRequestContext } from "@playwright/test";
import { AuthenticationClient } from '../authentication-client';
import { BookingClient } from "../booking-client";

export class ClientManager {
    private readonly authenticationClient: AuthenticationClient;
    private readonly bookingClient: BookingClient;

    constructor(private readonly request: APIRequestContext) {
        this.authenticationClient = new AuthenticationClient(this.request);
        this.bookingClient = new BookingClient(this.request);
    }

    onAuthenticationClient(): AuthenticationClient {
        return this.authenticationClient;
    }

    onBookingClient(): BookingClient {
        return this.bookingClient;
    }
}