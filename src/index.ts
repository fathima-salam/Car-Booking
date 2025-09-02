import { User } from "./models/user";
import { Sedan, SUV, LuxuryCar } from "./models/car";
import { RentalSystem } from "./models/rentalSystem";

const system = new RentalSystem();

system.addCar(new Sedan(1, "Honda City"));
system.addCar(new SUV(2, "Toyota Fortuner"));
system.addCar(new LuxuryCar(3, "BMW 7 Series"));

const user1 = new User(1, "Fathima");
const user2 = new User(2, "Rahul");

system.listCars();
system.bookCar(user1, 1, 3); 
system.bookCar(user2, 2, 5); 
system.listBookings();
system.returnCar(1);   
system.listCars();