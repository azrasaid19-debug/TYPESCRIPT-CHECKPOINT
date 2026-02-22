// Define the Vehicle interface
interface Vehicle {
  make: string;
  model: string;
  year: number;

  start(): void; // method must return void
}

// Implement the Car class
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  // Constructor to initialize properties
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Implement the start method
  start(): void {
    console.log("Car engine started");
  }
}

// Create an instance of Car
const myCar = new Car("Toyota", "Corolla", 2022);

// Call the start method
myCar.start();
