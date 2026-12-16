const { numberToLittleEndian64 } = require("../src/utils");

const length = 5;

const result = numberToLittleEndian64(length);

console.log("Length:", length);
console.log("Bytes:", result.toString("hex"));
console.log("Buffer length:", result.length);