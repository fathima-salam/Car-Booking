import { User } from "./user";
import { Car } from "./car";

export class Booking{
    constructor(
        public bookingid : number,
        public user : User,
        public car : Car,
        public hours : number,
        public totalFare : number
    )
    {}
}