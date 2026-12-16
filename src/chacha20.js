const { rotateLeft, add32 } = require("./utils");
const CONSTANTS = [
    0x61707865,
    0x3320646e,
    0x79622d32,
    0x6b206574
];

function quarterRound(a, b, c, d) {

    // 1. Addition
    a = add32(a, b);

    // 2. XOR
    d = (d ^ a) >>> 0;

    // 3. Rotation 16
    d = rotateLeft(d, 16);

    // 4. Addition
    c = add32(c, d);

    // 5. XOR
    b = (b ^ c) >>> 0;

    // 6. Rotation 12
    b = rotateLeft(b, 12);
    // 7. Addition
    a = add32(a, b);
    // 8. XOR
    d = (d ^ a) >>> 0;
    // 9. Rotation 8
    d = rotateLeft(d, 8);
    // 10. Addition
    c = add32(c, d);
    // 11. XOR
    b = (b ^ c) >>> 0;
    // 12. Rotation 7
    b = rotateLeft(b, 7);
    // 13. Return the new values
    return [a, b, c, d];
}
// this function converts a byte array to an array of 32-bit words - 4 bytes = 1 word
function bytesToWords(bytes) {
    const words = [];

    for (let i = 0; i < bytes.length; i += 4) {
        const word =
            bytes[i] |
            (bytes[i + 1] << 8) |
            (bytes[i + 2] << 16) |
            (bytes[i + 3] << 24);

        words.push(word >>> 0);
    }

    return words;
}
// this function creates the initial state for the ChaCha20 algorithm based on the key, counter, and nonce
function createInitialState(key, counter, nonce) {

    const keyWords = bytesToWords(key);
    const nonceWords = bytesToWords(nonce);

    // collect the constants, key, counter, and nonce into a single state array
    // ... is spread operator that expands an array into its elements
    const state = [
        ...CONSTANTS,
        ...keyWords,
        counter, // here we add the counter as a single 32-bit word becuase it takes one word
        ...nonceWords
    ];

    return state;
}

// this function performs the column round operation on the state array 
function columnRound(state) {
    // column 1
    // use destructuring assignment to update the state array with the results of the quarterRound function
    [state[0], state[4], state[8], state[12]] =
    quarterRound(
        state[0], state[4], state[8], state[12]
    );

    // column 2
    [state[1], state[5], state[9], state[13]] =
    quarterRound(
        state[1], state[5], state[9], state[13]
    );

    // column 3
    [state[2], state[6], state[10], state[14]] =
    quarterRound(
        state[2], state[6], state[10], state[14]
    );

    // column 4
    [state[3], state[7], state[11], state[15]] =
    quarterRound(
        state[3], state[7], state[11], state[15]
    );

    return state;
}
// this function performs the diagonal round operation on the state array 
// this is the same as the column round but with different indices for the quarter round function
function diagonalRound(state) {
    // diagonal 1
    [state[0], state[5], state[10], state[15]] =
    quarterRound(
        state[0], state[5], state[10], state[15]
    );

    // diagonal 2
    [state[1], state[6], state[11], state[12]] =
    quarterRound(
        state[1], state[6], state[11], state[12]
    );

    // diagonal 3
    [state[2], state[7], state[8], state[13]] =
    quarterRound(
        state[2], state[7], state[8], state[13]
    );

    // diagonal 4
    [state[3], state[4], state[9], state[14]] =
    quarterRound(
        state[3], state[4], state[9], state[14]
    );

    return state;
}
// this function performs a double round operation on the state array
function doubleRound(state) {
    // execute the column round first
    columnRound(state);

    // then execute the diagonal round
    diagonalRound(state);

    return state;
}
// this function performs 10 double rounds on the state array, which is equivalent to 20 rounds in total
function runRounds(state) {
    // 10 double rounds = 20 rounds in total
    for (let i = 0; i < 10; i++) {
        doubleRound(state);
    }

    return state;
}
// this function adds the initial state to the working state after the rounds have been executed
function addInitialState(initialState, workingState) {
    const finalState = [];

    for (let i = 0; i < initialState.length; i++) {
        finalState[i] = add32(
            initialState[i],
            workingState[i]
        );
    }

    return finalState;
}
// this function converts an array of 32-bit words to a byte array - 1 word = 4 bytes
function wordsToBytes(words) {
    const bytes = [];

    for (const word of words) {
        bytes.push(
            // extract each byte from the 32-bit word using bitwise operations and push them to the bytes array
            //  0xff extracts the least significant byte
            // >>> 8 shifts the bits to the right by 8 positions to extract the next byte
            // & 0xff extracts the next byte
            word & 0xff,
            (word >>> 8) & 0xff,
            (word >>> 16) & 0xff,
            (word >>> 24) & 0xff
        );
    }

    return Buffer.from(bytes);
}

function chacha20Block(key, counter, nonce) {

    // create the initial state based on the key, counter, and nonce
    const initialState = createInitialState(
        key,
        counter,
        nonce
    );

    // create a copy of the initial state to work on during the rounds
    const workingState = [...initialState];

    // execute 20 rounds on the working state 
    runRounds(workingState);

    // add the initial state to the working state to produce the final state
    const finalState = addInitialState(
        initialState,
        workingState
    );

    // convert the words to 64 bytes
    return wordsToBytes(finalState);
}
// this function performs an XOR operation between the data and the keystream to produce the ciphertext
function xorBytes(data, keystream) {
    // data : is the plaintext or ciphertext to be encrypted or decrypted
    // keystream : is the output of the chacha20Block function, which is used to encrypt or decrypt the data

    if (data.length !== keystream.length) {
        throw new Error("Data and keystream must be the same length");
    }
    const result = Buffer.alloc(data.length);

    for (let i = 0; i < data.length; i++) {
        result[i] = data[i] ^ keystream[i];
    }

    return result;
}
// this function encrypts the plaintext using the ChaCha20 algorithm with the provided key and nonce
function chacha20Encrypt(plaintext, key, nonce) {
    const ciphertext = Buffer.alloc(plaintext.length);

    const blockSize = 64;
    let counter = 1;

    for (let offset = 0; offset < plaintext.length; offset += blockSize) {

        // generate the keystream for the current block using the chacha20Block function
        const keystream = chacha20Block(
            key,
            counter,
            nonce
        );

        // determine the size of the current chunk
        const chunk = plaintext.subarray(
            offset,
            offset + blockSize
        );

        // perform the XOR operation between the current chunk of plaintext and the keystream to produce the ciphertext for this block
        const usedKeystream = keystream.subarray(
            0,
            chunk.length
        );

        const encryptedChunk = xorBytes(
            chunk,
            usedKeystream
        );

        // copy the encrypted chunk into the ciphertext buffer at the correct offset
        encryptedChunk.copy(ciphertext, offset);

        counter++;
    }

    return ciphertext;
}
// this function decrypts the ciphertext using the ChaCha20 algorithm with the provided key and nonce
function chacha20Decrypt(ciphertext, key, nonce) {
    return chacha20Encrypt(ciphertext, key, nonce);
}

module.exports = {
    quarterRound,
    bytesToWords,
    createInitialState,
    columnRound,
    diagonalRound,
    doubleRound,
    runRounds,
    addInitialState,
    wordsToBytes,
    chacha20Block,
    xorBytes,
    chacha20Encrypt,
    chacha20Decrypt
};