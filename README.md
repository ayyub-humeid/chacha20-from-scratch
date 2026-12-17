# ChaCha20-Poly1305

**[Live demo](https://ayyub-humeid.github.io/chacha20-from-scratch/)** | [العربية](README.ar.md)

Authenticated encryption ([RFC 8439](https://www.rfc-editor.org/rfc/rfc8439)) written in JavaScript without cryptography libraries.

- **ChaCha20** encrypts the message.
- **Poly1305** adds a tag that detects any change to the encrypted data.

> Educational project, not security audited. Do not use it to protect real data.

## Contents

- [Features and requirements](#features-and-requirements)
- [Web page](#web-page)
- [Terminal](#terminal)
- [Project structure](#project-structure)

## Features and requirements

**Features**

- Accepts UTF-8 text, including Arabic.
- Shows the encrypted text as Hex, then decrypts it back to the original.
- Generates a random 32-byte key and shows it. The web page also lets you paste a key to open a message.
- Generates a new random 12-byte nonce for every encryption and saves it with the encrypted text.
- Shows a clear message, without crashing, for an empty message, a wrong key, or damaged encrypted data.
- Self-test with the official RFC 8439 test vectors.

**Requirements**

- Web page: any modern browser. No installation, server or internet connection (the page only uses an optional web font).
- Terminal: [Node.js](https://nodejs.org) 18 or newer. No packages to install.
- It runs on another device without any change: copy the project folder and open it.

## Web page

Double-click `index.html` in the project folder. Nothing to install. The interface is in Arabic.

### Encrypt and open

1. Type a message and press **شفّر الرسالة** (Encrypt).
2. Press **افتح وتحقّق** (Open and verify).
3. The strip turns green and your message appears.

### Test the security

Each of these turns the strip red:

| Experiment | What to do |
|---|---|
| Tampering | Click any encrypted byte, then open |
| Wrong key | Press **جرّب مفتاح غلط** (Try a wrong key) |
| Changed AAD | Edit **البيانات المرافقة عند الفتح** (AAD at opening), then open |

Press **رجّع الأصل** (Restore) to undo your changes.

### Self-test

Press **شغّل التحقق الذاتي** (Run self-test). It runs the official RFC 8439 test vectors and shows that every result matches.

### Send a message

1. Press **نزّل الملف** (Download) to get `encrypted-data.json`.
2. Send the file and the key separately.
3. The receiver presses **افتح ملف مشفّر** (Open encrypted file), pastes the key, then opens it.

The file does not contain the key or the AAD.

## Terminal

Requires [Node.js](https://nodejs.org). Run these from the project folder.

**Run the program**

```bash
node src/main.js
```

It asks for a message, encrypts it to `encrypted-data.json`, decrypts it, then checks that a wrong key and modified data are rejected.

**Run the self-test** (official RFC 8439 vectors, prints PASS or FAIL)

```bash
node src/selftest.js
```

**Run a single test**

```bash
node tests/test-aead-encrypt.js
```

Tests print their results. Compare them with the test vectors in RFC 8439.

**Rebuild the web page** (only after editing `src/`)

```bash
node build.js
```

## Project structure

| Path | Contents |
|---|---|
| `src/chacha20.js` | ChaCha20 cipher |
| `src/poly1305.js` | Poly1305 tag |
| `src/aead.js` | Encrypt, decrypt and verify |
| `src/utils.js` | Helpers |
| `src/main.js` | Terminal program |
| `src/selftest.js` | Self-test with the RFC 8439 vectors |
| `public/` | Web page |
| `tests/` | Test scripts |
| `build.js` | Builds `public/crypto.js` from `src/` |
