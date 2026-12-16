const { chacha20Block } = require("../src/chacha20");

const key = Buffer.from(
    Array.from({ length: 32 }, (_, i) => i)
);

const nonce = Buffer.from([
    0x00, 0x00, 0x00, 0x09,
    0x00, 0x00, 0x00, 0x4a,
    0x00, 0x00, 0x00, 0x00
]);

const counter = 1;

const keystream = chacha20Block(
    key,
    counter,
    nonce
);

console.log("Length:", keystream.length);

console.log(
    keystream.toString("hex")
);