export abstract class Car {
    constructor(
        public id : number,
        public model : String,
        public available : boolean = true 
    ){}
    abstract calculateFare(hours: number): number;
}

export class Sedan extends Car{
    calculateFare(hours: number): number {
        return hours * 200;
    }
}

export class SUV extends Car{
    calculateFare(hours: number): number {
        return hours * 500;
    }
} 

export class LuxuryCar extends Car{
    calculateFare(hours: number): number {
        return hours * 700;
    }
}