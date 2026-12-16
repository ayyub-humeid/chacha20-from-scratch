const {
    chacha20Encrypt,
    chacha20Decrypt
} = require("../src/chacha20");

const key = Buffer.alloc(32);
const nonce = Buffer.alloc(12);

// tested plaintext
const plaintext = Buffer.from(
    "ChaCha20 is a stream cipher. " +
    "It processes data in blocks of 64 bytes. " +
    "We are testing multiple blocks now!",
    "utf8"
);

// Encryption
const ciphertext = chacha20Encrypt(
    plaintext,
    key,
    nonce
);

// Decryption
const decrypted = chacha20Decrypt(
    ciphertext,
    key,
    nonce
);

console.log("Plaintext:", plaintext.toString("utf8"));
console.log("Plaintext length:", plaintext.length);

console.log("Ciphertext:", ciphertext.toString("hex"));
console.log("Ciphertext length:", ciphertext.length);

console.log("Decrypted:", decrypted.toString("utf8"));