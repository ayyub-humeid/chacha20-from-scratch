const { createInitialState } = require("../src/chacha20");


const key = Buffer.from(
    Array.from({ length: 32 }, (_, i) => i + 1)
);


const nonce = Buffer.from([
    0x01, 0x02, 0x03, 0x04,
    0x05, 0x06, 0x07, 0x08,
    0x09, 0x0A, 0x0B, 0x0C
]);


const counter = 1;

const state = createInitialState(key, counter, nonce);


console.log("State length:", state.length);

state.forEach((word, index) => {
    console.log(
        `state[${index}]: 0x${word.toString(16).padStart(8, "0")}`
    );
});