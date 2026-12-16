const {
    diagonalRound,
    createInitialState
} = require("../src/chacha20");

const key = Buffer.alloc(32);
const nonce = Buffer.alloc(12);

const state = createInitialState(key, 0, nonce);

const result = diagonalRound(state);

console.log("State length:", result.length);

console.log(result.map(x =>
    x.toString(16).padStart(8, "0")
));