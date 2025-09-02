"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Booking = void 0;
class Booking {
    constructor(bookingid, user, car, hours, totalFare) {
        this.bookingid = bookingid;
        this.user = user;
        this.car = car;
        this.hours = hours;
        this.totalFare = totalFare;
    }
}
exports.Booking = Booking;
