const { updateAccumulator } = require("../src/poly1305");

const acc = BigInt(0);
const blockNumber = BigInt(113578);
const r = BigInt(2);
const p = (BigInt(2) ** BigInt(130)) - BigInt(5);

const result = updateAccumulator(acc, blockNumber, r, p);

console.log("Accumulator:", result.toString());