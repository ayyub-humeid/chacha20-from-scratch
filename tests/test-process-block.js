const { processBlock } = require("../src/poly1305");

const block = Buffer.from([
    0xAA,
    0xBB
]);

const result = processBlock(block);

console.log("Original block:", block.toString("hex"));
console.log("Processed hex:", "0x" + result.toString(16));
console.log("Processed decimal:", result.toString());