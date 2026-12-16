const { derivePoly1305Key } = require("../src/aead");

const key = Buffer.from(
    "000102030405060708090a0b0c0d0e0f" +
    "101112131415161718191a1b1c1d1e1f",
    "hex"
);

const nonce = Buffer.from(
    "000000000000004a00000000",
    "hex"
);

const polyKey = derivePoly1305Key(key, nonce);

console.log("Poly1305 Key:", polyKey.toString("hex"));
console.log("Key length:", polyKey.length);