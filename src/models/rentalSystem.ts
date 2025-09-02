import { Car } from '../models/car';
import { User } from '../models/user';
import { Booking } from '../models/booking';

export class RentalSystem {
    private cars: Car[] = [];
    private bookings: Booking[] = [];
    private bookingCount = 1;

    addCar(car: Car) {
        this.cars.push(car);
    }

    listCars() {
        console.log(" Available Cars:");
        this.cars.forEach((x) => {
            console.log(`${x.id}. ${x.model} - ${x.available ? "Available" : "Booked"}`);
        });
    }

    bookCar(user: User, carId: number, hours: number) {
        const car = this.cars.find(c => c.id === carId && c.available);
        if (!car) {
            console.log(" Car not available!");
            return;
        }
        const fare = car.calculateFare(hours);
        const booking = new Booking(this.bookingCount++, user, car, hours, fare);
        this.bookings.push(booking);
        car.available = false;

        console.log(`Booking Confirmed! ${user.name} booked ${car.model} for ${hours} hours. Fare: Rs.${fare}`);
    }

    returnCar(bookingId: number) {
        const booking = this.bookings.find(x => x.bookingid === bookingId);
        if (!booking) {
            console.log(" Booking not found!");
            return;
        }
        booking.car.available = true;
        console.log(`Car Returned: ${booking.car.model} by ${booking.user.name}`);
    }

    listBookings() {
        console.log("All Bookings:");
        this.bookings.forEach(b => {
            console.log(`#${b.bookingid} - ${b.user.name} booked ${b.car.model} for ${b.hours} hours (Rs.${b.totalFare})`);
        });
    }
}