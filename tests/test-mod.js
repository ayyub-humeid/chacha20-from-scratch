const { mod } = require("../src/poly1305");

console.log(mod(BigInt(23), BigInt(7)));
console.log(mod(BigInt(17), BigInt(5)));
console.log(mod(BigInt(-3), BigInt(5)));