const { quarterRound } = require("../src/chacha20");
// declaration of constants used in the quarter round function
const CONSTANTS = [
    0x61707865,
    0x3320646e,
    0x79622d32,
    0x6b206574
];

// Official test vector from RFC 8439
const result = quarterRound(
    0x11111111,
    0x01020304,
    0x9b8d6f43,
    0x01234567
);

console.log(
    result.map(value =>
        value.toString(16).padStart(8, "0")
    )
);