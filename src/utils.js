// src/utils.js

// Rotate Left: 
function rotateLeft(value, bits) {
    return ((value << bits) | (value >>> (32 - bits))) >>> 0;
}

// add 32 bit integers with wrap-around
function add32(a, b) {
    return (a + b) >>> 0;
}

// Pad data to a multiple of 16 bytes
function pad16(data) {
    const remainder = data.length % 16;

    if (remainder === 0) {
        return Buffer.from(data);
    }

    const paddingLength = 16 - remainder;

    return Buffer.concat([
        data,
        Buffer.alloc(paddingLength)
    ]);
}
// Convert a number to a little-endian 64-bit representation
function numberToLittleEndian64(value) {
    const result = Buffer.alloc(8);

    let number = BigInt(value);

    for (let i = 0; i < 8; i++) {
        result[i] = Number(number & BigInt(0xff));

        number = number >> BigInt(8);
    }

    return result;
}





module.exports = {
    rotateLeft,
    add32,
    pad16,
    numberToLittleEndian64
};