# Universal Encoder / Decoder

## Overview
This is a browser‑based **encoding and decoding tool** that works entirely on the client side (no server needed).  It provides a clean, dark‑mode, glass‑morphic UI where users can type **plain text** and instantly see the result in any of the supported encodings, or paste an encoded string to decode it back to text.

The app is built with plain HTML, CSS and vanilla JavaScript, so it runs in any modern browser without additional plugins.

---

## How It Works
1. **Select a direction** – *Text → Encoding* (encode) or *Encoding → Text* (decode).
2. **Choose a method** from the dropdown list.
3. **Enter your input** in the left textarea.  The result appears in the right textarea automatically (live update).
4. Use the **Copy**, **Swap**, or **Clear** buttons to manage the data.
5. Validation messages appear if the input does not match the selected encoding format.

All conversion happens in JavaScript using:
- `TextEncoder` / `TextDecoder` for UTF‑8 handling
- `BigInt` for arbitrary‑size numeric bases
- Custom algorithms for Base58, Base85, ROT13, XOR, SHA‑256, etc.

---

## Supported Encodings / Decodings
Below is a simple, human‑friendly description of each method and what the tool does.

### Binary
- **What it is**: Base‑2 representation using only `0` and `1`.
- **Encode**: Converts each byte of the text to an 8‑bit binary string (e.g., `A` → `01000001`).
- **Decode**: Reads groups of 8 bits and turns them back into characters.

### Octal
- **What it is**: Base‑8 representation using digits `0–7`.
- **Encode**: Represents each byte as a three‑digit octal number (e.g., `A` → `101`).
- **Decode**: Groups the digits in triples and converts them to bytes.

### Decimal
- **What it is**: Standard base‑10 numbers.
- **Encode**: Treats the whole byte sequence as a large integer and prints it in decimal.
- **Decode**: Parses the decimal string back to the integer and reconstructs the original bytes.

### Hexadecimal
- **What it is**: Base‑16 using `0‑9` and `A‑F`.
- **Encode**: Shows each byte as two hex digits (e.g., `A` → `41`).
### Hexadecimal
- **What it is**: Base‑16 using `0‑9` and `A‑F`.
- **Encode**: Shows each byte as two hex digits (e.g., `A` → `41`).
- **Decode**: Parses pairs of hex digits back to bytes.

### UTF‑8
- **What it is**: Variable‑length encoding of Unicode code points using 1‑4 bytes per character.
- **Encode**: Converts the input string to its UTF‑8 byte sequence and displays the bytes in hexadecimal (e.g., `A` → `41`, `€` → `E2 82 AC`).
- **Decode**: Takes a space‑separated list of hex bytes and reconstructs the original Unicode string.

### Base32
- **What it is**: Uses a 32‑character alphabet (`A‑Z2‑7`). Common in QR codes and email tokens.
- **Encode**: Packs bits into groups of five and maps them to the alphabet.
- **Decode**: Reverses the process, handling optional padding.

### Base58
- **What it is**: An alphabet of 58 characters that avoids ambiguous symbols (`0`, `O`, `I`, `l`). Used in Bitcoin addresses.
- **Encode**: Converts the byte array to a BigInt and repeatedly divides by 58, mapping remainders to the alphabet.
- **Decode**: Multiplies the result by 58 for each character and converts back to bytes.

### Base64
- **What it is**: 64‑character set (`A‑Z a‑z 0‑9 + /`). Widely used for embedding binary data in text (e.g., data URLs).
- **Encode**: Groups bytes into 24‑bit blocks and maps each 6‑bit chunk to the alphabet.
- **Decode**: Uses `atob` / `btoa` under the hood to convert between binary and ASCII.

### Base64URL
- **What it is**: A URL‑safe variant of Base64 (replaces `+` with `-` and `/` with `_`, removes padding `=`).
- **Encode**: Same as Base64, then performs the character replacements.
- **Decode**: Restores the original Base64 characters before decoding.

### Base85 (Ascii85)
- **What it is**: Uses 85 printable ASCII characters, giving a more compact representation than Base64.
- **Encode**: Treats the data as a large integer and repeatedly divides by 85, mapping remainders to the Ascii85 alphabet.
- **Decode**: Performs the inverse multiplication and converts back to bytes.

### URL encoding
- **What it is**: Percent‑encoding of unsafe characters in URLs (e.g., space → `%20`).
- **Encode**: Calls `encodeURIComponent` on the text.
- **Decode**: Calls `decodeURIComponent`.

### HTML entity encoding
- **What it is**: Represents characters as HTML entities (e.g., `<` → `&lt;`).
- **Encode**: Creates a temporary DOM element, sets its text, and reads `innerHTML` to get escaped entities.
- **Decode**: Puts the string into a temporary element's `innerHTML` and reads `innerText`.
### ROT13
- **What it is**: A simple Caesar cipher that rotates alphabetic characters by 13 places.
- **Encode / Decode**: The same operation; letters are shifted, non‑letters stay untouched.

### XOR (static key `0x5A`)
- **What it is**: Bitwise exclusive‑or with a single‑byte key (90 decimal).
- **Encode / Decode**: Each byte of the input is XORed with `0x5A`. Applying the operation twice returns the original data.

### SHA‑256 (hash)
- **What it is**: A cryptographic hash that produces a 256‑bit (64‑hex‑digit) digest.
- **Encode**: The tool hashes the UTF‑8 bytes of the input using the browser’s `crypto.subtle.digest` API and returns the hex string.
- **Decode**: Not possible (hashes are one‑way). The UI shows an error if you try to decode.

### MD5 (hash)
- **What it is**: A legacy 128‑bit hash (32‑hex‑digit). Included for compatibility.
- **Encode**: Same approach as SHA‑256 but using the `MD5` algorithm (not natively available in browsers, so the tool currently throws *"MD5 not implemented"* – you can extend it with a library if needed.
- **Decode**: Not possible for the same reason as SHA‑256.

---

## Running the App
1. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).
2. No server is required – the page runs completely locally.
3. To serve it via a static web server (e.g., `npx http-server .`), start the server in the project folder and navigate to `http://localhost:8080`.

---

## Extending the Tool
- Add new encodings by expanding the `converter` object in `script.js`.
- Update the `<select>` element in `index.html` with a new `<option>` and adjust validation patterns in `script.js`.
- For cryptographic algorithms not built‑in, import a lightweight library (e.g., CryptoJS) and expose it through the `converter` API.

---

**Enjoy converting!**
