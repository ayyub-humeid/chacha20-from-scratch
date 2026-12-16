// This function clamps the r value according to the Poly1305 specification.
function clampR(r) {
    const clamped = Buffer.from(r);

    // Clear the top 4 bits of bytes 3, 7, 11, 15
    clamped[3] &= 0x0f;
    clamped[7] &= 0x0f;
    clamped[11] &= 0x0f;
    clamped[15] &= 0x0f;

    // Clear the bottom 2 bits of bytes 4, 8, 12
    clamped[4] &= 0xfc;
    clamped[8] &= 0xfc;
    clamped[12] &= 0xfc;

    return clamped;
}
// This function converts a little-endian byte array to a BigInt.
function littleEndianToBigInt(bytes) {
    let result = BigInt(0);

    for (let i = 0; i < bytes.length; i++) {
        result += BigInt(bytes[i]) << (BigInt(8) * BigInt(i));
    }

    return result;
}

// This function computes the modulus of a number with respect to a given modulus, ensuring the result is non-negative.
function mod(number, modulus) {
    return ((number % modulus) + modulus) % modulus;
}
// This function processes a block of data by converting it to a BigInt and appending a 1 bit at the end.
function processBlock(block) {
    const number = littleEndianToBigInt(block);

    const appendedOne =
        BigInt(1) << (BigInt(8) * BigInt(block.length));

    return number + appendedOne;
}
// this function updates the accumulator with the new block number, multiplies it by r, and takes the result modulo p.
function updateAccumulator(acc, blockNumber, r, p) {
    return mod((acc + blockNumber) * r, p);
}
// This function calculates the final tag by adding the accumulator and s, then taking the result modulo 2^128.
function calculateFinalTag(acc, s) {
    const modulus = BigInt(2) ** BigInt(128);

    return mod(acc + s, modulus);
}
// This function converts a BigInt to a little-endian byte array of a specified length.
function bigIntToLittleEndian(value, length) {
    const result = Buffer.alloc(length);

    for (let i = 0; i < length; i++) {
        result[i] = Number(
            (value >> (BigInt(8) * BigInt(i))) & BigInt(0xff)
        );
    }

    return result;
}
// build the final poly1305 function that takes a message and a key, processes the message in blocks, and returns the final authentication tag.
function poly1305(message, key) {
    message = Buffer.from(message);
    key = Buffer.from(key);

    if (key.length !== 32) {
        throw new Error("Poly1305 key must be 32 bytes");
    }

    // Split the key into r and s
    const rBytes = key.subarray(0, 16); // cuz r is the first 16 bytes
    const sBytes = key.subarray(16, 32); // cuz s is the last 16 bytes

    // Clamp r
    const clampedR = clampR(rBytes);

    // Convert r and s to BigInt
    const r = littleEndianToBigInt(clampedR);
    const s = littleEndianToBigInt(sBytes);

    // Poly1305 prime
    const p = (BigInt(2) ** BigInt(130)) - BigInt(5);

    // Initialize accumulator
    let acc = BigInt(0);

    // Process message in 16-byte blocks
    for (let i = 0; i < message.length; i += 16) {
        const block = message.subarray(i, i + 16);

        const blockNumber = processBlock(block);

        acc = updateAccumulator(acc, blockNumber, r, p);
    }

    // Calculate final tag
    const tagNumber = calculateFinalTag(acc, s);

    // Return 16-byte authentication tag
    return bigIntToLittleEndian(tagNumber, 16);
}


module.exports = {
    clampR,
    littleEndianToBigInt,
    mod,
    processBlock,
    updateAccumulator,
    calculateFinalTag,
    bigIntToLittleEndian,
    poly1305
};