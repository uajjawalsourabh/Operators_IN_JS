let age = 65;
let isStudent = false;

let ticketPrice = (age < 5) ? 0 :
                  (age <= 12) ? 20 :
                  (age >= 60) ? 15 :
                  (isStudent) ? 25 : 40;

console.log("Age: " + age);
console.log("Ticket price: ₹" + ticketPrice);

let seatType = (age >= 60) ? "Senior Seat" : "Regular Seat";
console.log("Seat type: " + seatType);