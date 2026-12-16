const { calculateFinalTag } = require("../src/poly1305");

const acc = BigInt(227156);
const s = BigInt(100);

const tag = calculateFinalTag(acc, s);

console.log("Final Tag:", tag.toString());