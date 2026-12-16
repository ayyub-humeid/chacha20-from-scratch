const { littleEndianToBigInt } = require("../src/poly1305");

const bytes = Buffer.from([
    0x01, 0x02, 0x03, 0x04
]);

const result = littleEndianToBigInt(bytes);

console.log("Decimal:", result.toString());
console.log("Hex:", "0x" + result.toString(16));