const { clampR } = require("../src/poly1305");

const r = Buffer.alloc(16, 0xff);

const result = clampR(r);

console.log("Before:", r.toString("hex"));
console.log("After :", result.toString("hex"));