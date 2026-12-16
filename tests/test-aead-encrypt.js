const { chacha20Poly1305Encrypt } = require("../src/aead");

const key = Buffer.from(
    "808182838485868788898a8b8c8d8e8f" +
    "909192939495969798999a9b9c9d9e9f",
    "hex"
);

const nonce = Buffer.from(
    "070000004041424344454647",
    "hex"
);

const aad = Buffer.from(
    "50515253c0c1c2c3c4c5c6c7",
    "hex"
);

const plaintext = Buffer.from(
    "Ladies and Gentlemen of the class of '99: " +
    "If I could offer you only one tip for the future, " +
    "sunscreen would be it.",
    "utf8"
);

const result = chacha20Poly1305Encrypt(
    plaintext,
    aad,
    key,
    nonce
);

console.log("Ciphertext:", result.ciphertext.toString("hex"));
console.log("Tag:", result.tag.toString("hex"));