class Vehicle {}
class Car extends Vehicle {}
class Bike extends Vehicle {}
class Truck extends Vehicle {}

let myCar = new Car();
let myBike = new Bike();
let deliveryTruck = new Truck();

console.log("My car is Car? " + (myCar instanceof Car));
console.log("My car is Vehicle? " + (myCar instanceof Vehicle));
console.log("My bike is Car? " + (myBike instanceof Car));
console.log("Truck is Vehicle? " + (deliveryTruck instanceof Vehicle));