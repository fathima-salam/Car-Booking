"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LuxuryCar = exports.SUV = exports.Sedan = exports.Car = void 0;
class Car {
    constructor(id, model, available = true) {
        this.id = id;
        this.model = model;
        this.available = available;
    }
}
exports.Car = Car;
class Sedan extends Car {
    calculateFare(hours) {
        return hours * 200;
    }
}
exports.Sedan = Sedan;
class SUV extends Car {
    calculateFare(hours) {
        return hours * 500;
    }
}
exports.SUV = SUV;
class LuxuryCar extends Car {
    calculateFare(hours) {
        return hours * 700;
    }
}
exports.LuxuryCar = LuxuryCar;
