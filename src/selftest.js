// Self-test: runs the official RFC 8439 test vectors through this implementation
const { chacha20Block } = require("./chacha20");
const { poly1305 } = require("./poly1305");
const {
    chacha20Poly1305Encrypt,
    chacha20Poly1305Decrypt
} = require("./aead");

const hex = (value) => Buffer.from(value).toString("hex");

// RFC 8439, section 2.3.2: ChaCha20 block function
const blockKey = Buffer.from(Array.from({ length: 32 }, (_, i) => i));
const blockNonce = Buffer.from("000000090000004a00000000", "hex");

// RFC 8439, section 2.5.2: Poly1305 tag
const polyKey = Buffer.from(
    "85d6be7857556d337f4452fe42d506a80103808afb0db2fd4abff6af4149f51b",
    "hex"
);
const polyMessage = Buffer.from("Cryptographic Forum Research Group");

// RFC 8439, section 2.8.2: ChaCha20-Poly1305 AEAD
const aeadKey = Buffer.from(
    "808182838485868788898a8b8c8d8e8f909192939495969798999a9b9c9d9e9f",
    "hex"
);
const aeadNonce = Buffer.from("070000004041424344454647", "hex");
const aeadAad = Buffer.from("50515253c0c1c2c3c4c5c6c7", "hex");
const aeadPlaintext = Buffer.from(
    "Ladies and Gentlemen of the class of '99: " +
    "If I could offer you only one tip for the future, " +
    "sunscreen would be it."
);

const aeadCiphertext =
    "d31a8d34648e60db7b86afbc53ef7ec2a4aded51296e08fea9e2b5a736ee62d6" +
    "3dbea45e8ca9671282fafb69da92728b1a71de0a9e060b2905d6a5b67ecd3b36" +
    "92ddbd7f2d778b8c9803aee328091b58fab324e4fad675945585808b4831d7bc" +
    "3ff4def08e4b7a9de576d26586cec64b6116";
const aeadTag = "1ae10b594f09e26a7e902ecbd0600691";

function runSelfTest() {
    const checks = [];

    function check(name, expected, run) {
        let actual;

        try {
            actual = run();
        } catch (error) {
            actual = "error: " + error.message;
        }

        checks.push({ name, expected, actual, passed: actual === expected });
    }

    check(
        "ChaCha20 block function (RFC 8439, 2.3.2)",
        "10f1e7e4d13b5915500fdd1fa32071c4c7d1f4c733c068030422aa9ac3d46c4e" +
        "d2826446079faa0914c2d705d98b02a2b5129cd1de164eb9cbd083e8a2503c4e",
        () => hex(chacha20Block(blockKey, 1, blockNonce))
    );

    check(
        "Poly1305 tag (RFC 8439, 2.5.2)",
        "a8061dc1305136c6c22b8baf0c0127a9",
        () => hex(poly1305(polyMessage, polyKey))
    );

    check(
        "AEAD ciphertext + tag (RFC 8439, 2.8.2)",
        aeadCiphertext + aeadTag,
        () => {
            const { ciphertext, tag } = chacha20Poly1305Encrypt(
                aeadPlaintext, aeadAad, aeadKey, aeadNonce
            );

            return hex(ciphertext) + hex(tag);
        }
    );

    check(
        "AEAD decryption returns the original text",
        aeadPlaintext.toString("utf8"),
        () => chacha20Poly1305Decrypt(
            Buffer.from(aeadCiphertext, "hex"),
            aeadAad,
            Buffer.from(aeadTag, "hex"),
            aeadKey,
            aeadNonce
        ).toString("utf8")
    );

    return { passed: checks.every((c) => c.passed), checks };
}

module.exports = { runSelfTest };

// node src/selftest.js
if (typeof require !== "undefined" && require.main === module) {
    const result = runSelfTest();

    for (const c of result.checks) {
        console.log(`${c.passed ? "PASS" : "FAIL"}  ${c.name}`);
        if (!c.passed) {
            console.log("  expected:", c.expected);
            console.log("  actual:  ", c.actual);
        }
    }

    console.log(result.passed ? "\nSelf-test passed" : "\nSelf-test FAILED");
    process.exitCode = result.passed ? 0 : 1;
}
