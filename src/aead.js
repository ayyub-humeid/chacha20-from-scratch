const { pad16, numberToLittleEndian64 } = require("./utils");
const {
    chacha20Block,
    chacha20Encrypt,
    chacha20Decrypt
} = require("./chacha20");
const { poly1305 } = require("./poly1305");
// this function builds the data that will be authenticated by Poly1305
function buildMacData(aad, ciphertext) {
    aad = Buffer.from(aad);
    ciphertext = Buffer.from(ciphertext);

    const paddedAAD = pad16(aad);
    const paddedCiphertext = pad16(ciphertext);

    const aadLength = numberToLittleEndian64(aad.length);
    const ciphertextLength = numberToLittleEndian64(ciphertext.length);

    return Buffer.concat([
        paddedAAD,
        paddedCiphertext,
        aadLength,
        ciphertextLength
    ]);
}


// this function derives the Poly1305 key from the ChaCha20 key and nonce
function derivePoly1305Key(key, nonce) {
    const block = chacha20Block(key, 0, nonce);

    return block.subarray(0, 32);
}

// this function encrypts the plaintext and computes the authentication tag
function chacha20Poly1305Encrypt(plaintext, aad, key, nonce) {
    plaintext = Buffer.from(plaintext);
    aad = Buffer.from(aad);
    key = Buffer.from(key);
    nonce = Buffer.from(nonce);

    if (key.length !== 32) {
        throw new Error("Key must be 32 bytes");
    }

    if (nonce.length !== 12) {
        throw new Error("Nonce must be 12 bytes");
    }

    // 1. Derive the one-time Poly1305 key
    const polyKey = derivePoly1305Key(key, nonce);

    // 2. Encrypt plaintext using ChaCha20 (counter starts at 1)
    const ciphertext = chacha20Encrypt(plaintext, key, nonce);

    // 3. Build the MAC data
    const macData = buildMacData(aad, ciphertext);

    // 4. Calculate authentication tag
    const tag = poly1305(macData, polyKey);

    return {
        ciphertext,
        tag
    };
}
// this function verifies the authentication tag
function verifyTag(expectedTag, receivedTag) {
    if (expectedTag.length !== 16 || receivedTag.length !== 16) {
        return false;
    }

    let difference = 0;

    for (let i = 0; i < 16; i++) {
        difference |= expectedTag[i] ^ receivedTag[i];
    }

    return difference === 0;
}

// this function decrypts the ciphertext and verifies the authentication tag
function chacha20Poly1305Decrypt(
    ciphertext,
    aad,
    tag,
    key,
    nonce
) {
    ciphertext = Buffer.from(ciphertext);
    aad = Buffer.from(aad);
    tag = Buffer.from(tag);
    key = Buffer.from(key);
    nonce = Buffer.from(nonce);

    if (key.length !== 32) throw new Error("Key must be 32 bytes");
    if (nonce.length !== 12) throw new Error("Nonce must be 12 bytes");
    if (tag.length !== 16) throw new Error("Tag must be 16 bytes");

    const polyKey = derivePoly1305Key(key, nonce);
    const macData = buildMacData(aad, ciphertext);
    const expectedTag = poly1305(macData, polyKey);

    if (!verifyTag(expectedTag, tag)) {
        throw new Error("Authentication failed: Invalid tag");
    }

    return chacha20Decrypt(ciphertext, key, nonce);
}





module.exports = {
    buildMacData,
    derivePoly1305Key,
    chacha20Poly1305Encrypt,
    verifyTag,
    chacha20Poly1305Decrypt
};