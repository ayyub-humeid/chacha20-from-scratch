const { rotateLeft, add32 } = require("../src/utils");

// اختبار Rotation
const value = 0x12345678;

console.log("Original:", value.toString(16));
console.log("Rotated :", rotateLeft(value, 16).toString(16));

// اختبار Addition
console.log("Addition:", add32(0xFFFFFFFF, 1).toString(16));