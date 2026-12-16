const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");
const {
    chacha20Poly1305Encrypt,
    chacha20Poly1305Decrypt
} = require("./aead");
// save the encrypted data to a file
const fs = require("node:fs");

// Used only for secure random key and nonce generation
const crypto = require("node:crypto");

const rl = readline.createInterface({
    input,
    output
});

async function main() {
    // Get plaintext from user
    const plaintext = await rl.question(
        "Enter your message: "
    );

    // Reject empty messages
    if (plaintext.trim().length === 0) {
        console.log("Error: Message cannot be empty.");
        rl.close();
        return;
    }

    console.log("\nYour message:", plaintext);

    // Generate a secure random key (32 bytes)
    const key = crypto.randomBytes(32);

    // Generate a unique nonce (12 bytes)
    const nonce = crypto.randomBytes(12);

    console.log("\nGenerated Key:", key.toString("hex"));
    console.log("Generated Nonce:", nonce.toString("hex"));
    // Encrypt plaintext using ChaCha20-Poly1305
    const encrypted = chacha20Poly1305Encrypt(
        Buffer.from(plaintext, "utf8"),
        Buffer.alloc(0),
        key,
        nonce
    );

    console.log("\nCiphertext:", encrypted.ciphertext.toString("hex"));
    console.log("Authentication Tag:", encrypted.tag.toString("hex"));
    // Save encrypted data
    const encryptedData = {
        nonce: nonce.toString("hex"),
        ciphertext: encrypted.ciphertext.toString("hex"),
        tag: encrypted.tag.toString("hex")
    };

    fs.writeFileSync(
        "encrypted-data.json",
        JSON.stringify(encryptedData, null, 4),
        "utf8"
    );

    console.log("\nEncrypted data saved to encrypted-data.json");


    // Read encrypted data from JSON file
    const savedData = JSON.parse(
        fs.readFileSync("encrypted-data.json", "utf8")
    );

    // Convert hexadecimal values back to Buffers
    const savedNonce = Buffer.from(savedData.nonce, "hex");
    const savedCiphertext = Buffer.from(savedData.ciphertext, "hex");
    const savedTag = Buffer.from(savedData.tag, "hex");

    // Decrypt and verify authentication tag
    try {
        const decrypted = chacha20Poly1305Decrypt(
            savedCiphertext,
            Buffer.alloc(0),
            savedTag,
            key,
            savedNonce
        );

        console.log("\nDecrypted Message:", decrypted.toString("utf8"));
        console.log("Decryption Successful:", decrypted.toString("utf8") === plaintext);

    } catch (error) {
        console.log("Decryption Failed:", error.message);
    }

    console.log("\n--- Security Tests ---");

    // Test 1: Wrong key
    const wrongKey = crypto.randomBytes(32);

    try {
        chacha20Poly1305Decrypt(
            savedCiphertext,
            Buffer.alloc(0),
            savedTag,
            wrongKey,
            savedNonce
        );

        console.log("Wrong Key Test: FAILED");
    } catch (error) {
        console.log("Wrong Key Test: PASSED");
        console.log("Reason:", error.message);
    }

    // Test 2: Tampered ciphertext
    const damagedCiphertext = Buffer.from(savedCiphertext);

    // Change the first byte
    damagedCiphertext[0] ^= 1;

    try {
        chacha20Poly1305Decrypt(
            damagedCiphertext,
            Buffer.alloc(0),
            savedTag,
            key,
            savedNonce
        );

        console.log("Tampered Ciphertext Test: FAILED");
    } catch (error) {
        console.log("Tampered Ciphertext Test: PASSED");
        console.log("Reason:", error.message);
    }


    rl.close();



}

main();