const { xorBytes } = require("../src/chacha20");

const plaintext = Buffer.from([0x55]);
const keystream = Buffer.from([0xF0]);

const ciphertext = xorBytes(plaintext, keystream);

console.log("Plaintext :", plaintext.toString("hex"));
console.log("Keystream :", keystream.toString("hex"));
console.log("Ciphertext:", ciphertext.toString("hex"));