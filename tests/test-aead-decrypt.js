const {
    chacha20Poly1305Encrypt,
    chacha20Poly1305Decrypt
} = require("../src/aead");

const key = Buffer.from(
    "808182838485868788898a8b8c8d8e8f" +
    "909192939495969798999a9b9c9d9e9f",
    "hex"
);

const nonce = Buffer.from(
    "070000004041424344454647",
    "hex"
);

const aad = Buffer.from("50515253c0c1c2c3c4c5c6c7", "hex");

const plaintext = Buffer.from(
    "Ladies and Gentlemen of the class of '99: " +
    "If I could offer you only one tip for the future, " +
    "sunscreen would be it.",
    "utf8"
);

// Encryption
const encrypted = chacha20Poly1305Encrypt(
    plaintext, aad, key, nonce
);

// Decryption
const decrypted = chacha20Poly1305Decrypt(
    encrypted.ciphertext,
    aad,
    encrypted.tag,
    key,
    nonce
);

console.log("Decrypted:", decrypted.toString("utf8"));
console.log("Matches:", decrypted.equals(plaintext));

// Tampering test
const damagedTag = Buffer.from(encrypted.tag);
damagedTag[0] ^= 1;

try {
    chacha20Poly1305Decrypt(
        encrypted.ciphertext,
        aad,
        damagedTag,
        key,
        nonce
    );
} catch (error) {
    console.log("Tampering detected:", error.message);
}