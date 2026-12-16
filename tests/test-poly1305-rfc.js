const { poly1305 } = require("../src/poly1305");

const key = Buffer.from(
    "85d6be7857556d337f4452fe42d506a8" +
    "0103808afb0db2fd4abff6af4149f51b",
    "hex"
);

const message = Buffer.from(
    "Cryptographic Forum Research Group",
    "utf8"
);

const tag = poly1305(message, key);

console.log("Generated Tag:", tag.toString("hex"));