const { wordsToBytes } = require("../src/chacha20");

const words = [0x04030201];

const result = wordsToBytes(words);

console.log(result);
console.log([...result].map(byte =>
    byte.toString(16).padStart(2, "0")
));