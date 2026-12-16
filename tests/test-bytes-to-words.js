const { bytesToWords } = require("../src/chacha20");

// 4 bytes to 1 word because 1 word = 4 bytes
const bytes = Buffer.from([
    0x01, 0x02, 0x03, 0x04,
    0x05, 0x06, 0x07, 0x08
]);

const words = bytesToWords(bytes);

console.log(
    words.map(word => "0x" + word.toString(16).padStart(8, "0"))
);