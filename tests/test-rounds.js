const {
    createInitialState,
    runRounds
} = require("../src/chacha20");

const key = Buffer.alloc(32);
const nonce = Buffer.alloc(12);

const state = createInitialState(key, 0, nonce);

console.log("Before Rounds:");
console.log(state.map(x =>
    x.toString(16).padStart(8, "0")
));

const result = runRounds(state);

console.log("\nAfter 20 Rounds:");
console.log(result.map(x =>
    x.toString(16).padStart(8, "0")
));