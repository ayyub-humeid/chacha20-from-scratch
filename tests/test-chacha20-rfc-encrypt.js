const { chacha20Encrypt } = require("../src/chacha20");

const key = Buffer.from(
    "000102030405060708090a0b0c0d0e0f" +
    "101112131415161718191a1b1c1d1e1f",
    "hex"
);

const nonce = Buffer.from(
    "000000000000004a00000000",
    "hex"
);

const counter = 1;

const plaintext = Buffer.from(
    "Ladies and Gentlemen of the class of '99: " +
    "If I could offer you only one tip for the future, " +
    "sunscreen would be it.",
    "utf8"
);

const ciphertext = chacha20Encrypt(
    plaintext,
    key,
    nonce
);

console.log("Ciphertext:");
console.log(ciphertext.toString("hex"));