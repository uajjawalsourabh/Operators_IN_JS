let age = 16;
let hasMoney = true;
let withParents = false;
let canWatchAdult = age >= 18 || withParents;
console.log("Can watch adult movie? " + canWatchAdult);

let canBuyPopcorn = hasMoney && age >= 10;
console.log("Can buy popcorn? " + canBuyPopcorn);

let isTeenager = age >= 13 && age <= 19;
console.log("Is teenager? " + isTeenager);

let canEnter = hasMoney && !(age < 5);
console.log("Can enter theater? " + canEnter);