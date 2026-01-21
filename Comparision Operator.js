let age = 17;
let ticketPrice = 250;

console.log("Is adult? " + (age >= 18));
console.log("Can buy ticket? " + (age > 12));
console.log("Is senior citizen? " + (age >= 60));
console.log("Has discount? " + (age <= 12 || age >= 60));
console.log("Full price? " + (age >= 18 && age < 60));
console.log("Free ticket? " + (age == 5));