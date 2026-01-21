let applePrice = 50;
let appleQuantity = 3;
let bananaPrice = 30;
let bananaQuantity = 4;

let totalApples = applePrice * appleQuantity;
let totalBananas = bananaPrice * bananaQuantity;
let totalBill = totalApples + totalBananas;
let perPerson = totalBill / 2;

console.log("Apple cost: ₹" + totalApples);
console.log("Banana cost: ₹" + totalBananas);
console.log("Total bill: ₹" + totalBill);

console.log("Each person pays: ₹" + perPerson);
