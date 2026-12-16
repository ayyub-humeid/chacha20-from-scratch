const { verifyTag } = require("../src/aead");

const correctTag = Buffer.from(
    "1ae10b594f09e26a7e902ecbd0600691",
    "hex"
);

const receivedTag = Buffer.from(
    "1ae10b594f09e26a7e902ecbd0600691",
    "hex"
);

const tamperedTag = Buffer.from(
    "1ae10b594f09e26a7e902ecbd0600690",
    "hex"
);

console.log("Correct:", verifyTag(correctTag, receivedTag));
console.log("Tampered:", verifyTag(correctTag, tamperedTag));