let positiveNum = 16;
let negativeNum = -16;

console.log("Positive 16 >> 1: " + (positiveNum >> 1));
// 8
console.log("Positive 16 >>> 1: " + (positiveNum >>> 1));
// 8

console.log("Negative -16 >> 1: " + (negativeNum >> 1));
// -8
console.log("Negative -16 >>> 1: " + (negativeNum >>> 1));
// 2147483640

let bigNumber = 2147483648;
// Larger than 2^31
console.log("Big number >> 1: " + (bigNumber >> 1));
console.log("Big number >>> 1: " + (bigNumber >>> 1));