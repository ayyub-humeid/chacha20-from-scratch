const { bigIntToLittleEndian } = require("../src/poly1305");

const value = BigInt("0x04030201");

const result = bigIntToLittleEndian(value, 4);

console.log("Bytes:", result.toString("hex"));