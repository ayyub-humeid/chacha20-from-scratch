const { buildMacData } = require("../src/aead");

const aad = Buffer.from("HELLO");
const ciphertext = Buffer.from("ABC");

const result = buildMacData(aad, ciphertext);

console.log("MAC Data:", result.toString("hex"));
console.log("Total length:", result.length);