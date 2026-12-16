const { pad16 } = require("../src/utils");

const data = Buffer.from([
    0xAA, 0xBB, 0xCC, 0xDD, 0xEE
]);

const result = pad16(data);

console.log("Original length:", data.length);
console.log("Padded length:", result.length);
console.log("Result:", result.toString("hex"));