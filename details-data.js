const detailsData = {
  binary: {
    name: "Binary",
    category: "Numeric",
    description: "Binary representation (Base-2) is the most fundamental data representation system used in digital computing and communications. It uses only two symbols: 0 (representing 'off', low voltage, or false) and 1 (representing 'on', high voltage, or true). Every character, number, picture, or video processed by a computer is ultimately converted into a sequence of binary digits (bits).",
    howItWorks: "Text characters are mapped to integers using standard character sets (like ASCII or UTF-8). For standard Latin text, each character has a decimal byte value (0–255). This decimal value is converted into an 8-bit binary word (one byte) using successive division by 2. The bits are arranged in powers of 2: from right to left, the positions represent 2⁰, 2¹, 2², 2³, 2⁴, 2⁵, 2⁶, 2⁷.",
    uses: [
      "Low-level computer hardware programming and device driver instruction sets.",
      "Bitwise logic operations (AND, OR, XOR, NOT) in software development.",
      "Network transmission stream diagnostics and binary protocols (like IP, TCP).",
      "Storage allocation, file formatting, and machine-level CPU architectures."
    ],
    manualMethod: "To encode the uppercase letter 'T' (ASCII decimal 84) into binary manually:\n\n1. Locate the character in the ASCII table to find its decimal code point: 84.\n2. Repeatedly divide the decimal number by 2 and write down the remainders:\n   - 84 ÷ 2 = 42 (remainder 0)\n   - 42 ÷ 2 = 21 (remainder 0)\n   - 21 ÷ 2 = 10 (remainder 1)\n   - 10 ÷ 2 = 5 (remainder 0)\n   - 5 ÷ 2 = 2 (remainder 1)\n   - 2 ÷ 2 = 1 (remainder 0)\n   - 1 ÷ 2 = 0 (remainder 1)\n3. Assemble the remainder list from the last division to the first (bottom to top): 1010100.\n4. Because standard bytes consist of 8 bits, pad the left side with a leading zero to get the final result: 01010100."
  },
  octal: {
    name: "Octal",
    category: "Numeric",
    description: "The Octal numbering system is a base-8 positional numeral system that uses the digits 0 through 7. Historically, it was widely used in early computing because one octal digit represents exactly three binary bits (2³ = 8), allowing computer programmers to read and write binary strings in a much shorter format.",
    howItWorks: "Each character's decimal ASCII/UTF-8 byte value is divided by 8 successively. The remainders represent the digits of the octal representation. Because one byte spans up to 255 in decimal, it occupies up to three octal digits (from 000 to 377).",
    uses: [
      "Configuring file access permissions in UNIX/Linux systems (e.g., chmod 755 represents user, group, and others permission levels).",
      "Representing 12-bit, 24-bit, or 36-bit words in legacy mainframes (like the PDP-8, PDP-11, or CDC 6000 series).",
      "Escaping special characters in web URLs, programming languages, and shell scripts."
    ],
    manualMethod: "To encode the letter 'T' (ASCII decimal 84) to octal manually:\n\n1. Get the ASCII decimal code point: 84.\n2. Successively divide 84 by 8, keeping track of the quotients and remainders:\n   - 84 ÷ 8 = 10 (remainder 4)\n   - 10 ÷ 8 = 1 (remainder 2)\n   - 1 ÷ 8 = 0 (remainder 1)\n3. Read the remainders from bottom to top: 1, 2, 4.\n4. This yields 124. Pad it to 3 digits if required for format alignment: 124."
  },
  decimal: {
    name: "Decimal",
    category: "Numeric",
    description: "Decimal representation (Base-10) is the standard positional numbering system used worldwide by humans. It uses ten digits: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. In this context, decimal representation displays the raw integer codes of characters.",
    howItWorks: "Text characters are mapped to unique integer numbers according to ASCII or Unicode conventions. The decimal numbers directly correspond to the index values of the characters within these universal tables.",
    uses: [
      "General debugging to check ASCII values or Unicode code points of characters.",
      "Working with character streams in programming environments (e.g., String.fromCharCode inputs).",
      "Teaching introductory concepts of character-to-number mapping in computer science."
    ],
    manualMethod: "To manually convert a string to decimal:\n\n1. Take the text characters, for example: 'T', 'o', 'o', 'l'.\n2. Look up each character in a standard ASCII table:\n   - 'T' = 84\n   - 'o' = 111\n   - 'o' = 111\n   - 'l' = 108\n3. Write these decimal values, separating them with spaces for readability: 84 111 111 108."
  },
  hex: {
    name: "Hexadecimal",
    category: "Numeric",
    description: "Hexadecimal (Base-16) is a positional numeral system that uses sixteen distinct symbols: 0–9 to represent values zero to nine, and A–F (or a–f) to represent values ten to fifteen. It is standard in computing because exactly two hexadecimal digits represent one 8-bit byte.",
    howItWorks: "Each character's decimal byte code (0–255) is divided by 16. The remainder of the division gives the lower digit, and the quotient gives the upper digit. The resulting digits are mapped to the symbols 0-9 and A-F.",
    uses: [
      "Inspecting binary files and memory dumps using hex editors.",
      "Defining colors in web styling stylesheets (HTML/CSS) as hexadecimal values (e.g., #000000 is black, #FFFFFF is white).",
      "Formatting MAC addresses, IPv6 nodes, and cryptographic hashes (e.g. SHA, MD5)."
    ],
    manualMethod: "To encode the uppercase letter 'T' (ASCII 84) to hexadecimal manually:\n\n1. Retrieve the decimal value: 84.\n2. Divide 84 by 16:\n   - 84 ÷ 16 = 5 (remainder 4)\n   - 5 ÷ 16 = 0 (remainder 5)\n3. Read the remainders from bottom to top: 5, 4.\n4. This yields 54 in hexadecimal. (Decimal values 10-15 map to A-F if they appear as remainders: 10=A, 11=B, 12=C, 13=D, 14=E, 15=F)."
  },
  base32: {
    name: "Base32",
    category: "Bases",
    description: "Base32 is a binary-to-text encoding scheme that represents binary data using a set of 32 characters (usually letters A–Z and numbers 2–7). It is designed to be case-insensitive, human-readable, and free from character confusion.",
    howItWorks: "It groups the binary data stream into blocks of 5 bits (2⁵ = 32). Every 5 bytes (40 bits) of input maps to exactly 8 characters in Base32. If the data is not a multiple of 5 bits, padding is added using the '=' character at the end.",
    uses: [
      "Storing shared secrets in Multi-Factor Authentication setups (Google Authenticator TOTP keys).",
      "Naming hidden services on networks like Tor (onion addresses).",
      "Distributing software license keys and system installation codes."
    ],
    manualMethod: "To encode the string 'HI' to Base32 manually:\n\n1. Convert 'HI' into binary bytes:\n   - 'H' = 01001000\n   - 'I' = 01001001\n   - Combined binary: 0100100001001001 (16 bits)\n2. Split this binary sequence into groups of 5 bits:\n   - Group 1: 01001 (Decimal 9)\n   - Group 2: 00001 (Decimal 1)\n   - Group 3: 00100 (Decimal 4)\n   - Group 4: 10000 (Decimal 16 - padded with trailing zeros to fill the 5-bit block)\n3. Map these numbers to the Base32 alphabet (A-Z is 0-25, 2-7 is 26-31):\n   - Index 9 = 'J'\n   - Index 1 = 'B'\n   - Index 4 = 'E'\n   - Index 16 = 'Q'\n4. The resulting string is 'JBEQ'. Pad it with '=' characters to reach the standard 8-character block boundary: 'JBEQ===='."
  },
  base58: {
    name: "Base58",
    category: "Bases",
    description: "Base58 is an alphanumeric encoding format that excludes characters that look visually ambiguous. It omits 0 (zero), O (capital o), I (capital i), and l (lowercase L), and excludes punctuation symbols like + and /. This makes it highly resistant to transcription and typing errors.",
    howItWorks: "It converts a sequence of bytes into a single big integer in base-256. It then repeatedly divides this number by 58. The remainders map to the 58-character alphabet: 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz. Leading zero bytes (which would be mathematically lost during base conversion) are counted separately and prepended as '1' characters.",
    uses: [
      "Generating public addresses in cryptocurrencies like Bitcoin, Litecoin, and Solana.",
      "Generating short, user-friendly identifiers and tracking links.",
      "Packaging cryptographic hash results for manual copy-paste verification."
    ],
    manualMethod: "To encode the decimal byte value 67 (character 'C') to Base58 manually:\n\n1. Check for leading zero bytes. There are none.\n2. Divide the value 67 by 58:\n   - 67 ÷ 58 = 1 (remainder 9)\n   - 1 ÷ 58 = 0 (remainder 1)\n3. Read the remainders from bottom to top: 1, 9.\n4. Map these indices to the Base58 alphabet (where '1' is index 0, '2' is index 1, 'A' is index 9):\n   - Index 1 = '2'\n   - Index 9 = 'A'\n5. The resulting Base58 string is '2A'."
  },
  base64: {
    name: "Base64",
    category: "Bases",
    description: "Base64 is the most common binary-to-text encoding standard. It represents binary data using 64 printable characters: letters A–Z, a–z, digits 0–9, +, and /.",
    howItWorks: "It splits binary data into blocks of 6 bits (2⁶ = 64). A group of 3 bytes (24 bits) translates to exactly 4 Base64 characters. If the data is not a multiple of 3 bytes, it is padded with '=' characters at the end.",
    uses: [
      "Embedding small images directly inside HTML, CSS, or JSON files.",
      "Sending files as email attachments using the MIME standard.",
      "Sending raw binary payload data over HTTP request APIs."
    ],
    manualMethod: "To encode the text 'CAT' into Base64 manually:\n\n1. Get the ASCII values: 'C' = 67, 'A' = 65, 'T' = 84.\n2. Convert the ASCII values to 8-bit binary strings:\n   - 67 = 01000011\n   - 65 = 01000001\n   - 84 = 01010100\n   - Combined binary stream: 010000110100000101010100 (24 bits)\n3. Regroup the 24 bits into four 6-bit blocks:\n   - Block 1: 010000 (Decimal 16)\n   - Block 2: 110100 (Decimal 52)\n   - Block 3: 000101 (Decimal 5)\n   - Block 4: 010100 (Decimal 20)\n4. Map these numbers to the Base64 alphabet (A-Z, a-z, 0-9, +, /):\n   - Index 16 = 'Q'\n   - Index 52 = '0' (zero)\n   - Index 5  = 'F'\n   - Index 20 = 'U'\n5. The resulting Base64 string is 'Q0FU'."
  },
  base64url: {
    name: "Base64URL",
    category: "Bases",
    description: "Base64URL is a modified version of Base64 designed specifically to be safe to use in web URLs and filename paths. It replaces characters that have special syntactic meanings in URLs with safe characters, and removes trailing padding characters.",
    howItWorks: "The encoding process is identical to standard Base64. However, the output replaces the standard Base64 characters + and / with - (minus) and _ (underscore). Additionally, the trailing = padding characters are discarded because the exact length can be determined from the encoded string size during decoding.",
    uses: [
      "Constructing web-safe payloads for JSON Web Tokens (JWT).",
      "Encoding state parameters in web authentication request URIs (like OAuth 2.0).",
      "Generating safe filesystem filenames that avoid folder separators."
    ],
    manualMethod: "To encode a value to Base64URL manually:\n\n1. Perform standard Base64 encoding. For example, encoding a binary string yields 'eyJhbGciOiJIUzI1NiJ9+Lw=='.\n2. Replace all '+' characters with '-' to get: 'eyJhbGciOiJIUzI1NiJ9-Lw=='.\n3. Replace all '/' characters with '_' (none present here).\n4. Strip all '=' padding characters from the end of the string to get the final result: 'eyJhbGciOiJIUzI1NiJ9-Lw'."
  },
  base85: {
    name: "Base85",
    category: "Bases",
    description: "Base85 (also known as Ascii85) is a binary-to-text encoding format. It is more efficient than Base64, increasing data size by only 25% (whereas Base64 increases size by 33%).",
    howItWorks: "It groups data into blocks of 4 bytes (32 bits). A 32-bit integer is converted into a 5-digit base-85 number (since 85⁵ > 2³²). These digits are mapped to the character set starting from ASCII character 33 ('!') through ASCII character 117 ('u').",
    uses: [
      "Compressing graphics and fonts in Adobe PDF files.",
      "Formatting patches in version control tools like Git.",
      "Saving network transmission bandwidth in high-volume text protocols."
    ],
    manualMethod: "To encode a 4-byte block with byte values [0, 0, 0, 84] (representing character 'T') manually:\n\n1. Combine the 4 bytes into a single 32-bit integer: 84.\n2. Convert the integer 84 to base-85 digits by dividing by 85 successively:\n   - 84 ÷ 85 = 0 (remainder 84)\n3. Write down the 5 base-85 digits (padded with leading zeros): 0, 0, 0, 0, 84.\n4. Shift each digit into the printable ASCII range by adding 33:\n   - 0 + 33 = 33 (ASCII character '!')\n   - 0 + 33 = 33 (ASCII character '!')\n   - 0 + 33 = 33 (ASCII character '!')\n   - 0 + 33 = 33 (ASCII character '!')\n   - 84 + 33 = 117 (ASCII character 'u')\n5. The resulting Base85 block is '!!!!u'."
  },
  url: {
    name: "URL Encoding",
    category: "Web",
    description: "URL Encoding (also known as Percent-Encoding) is a mechanism for encoding information in a Uniform Resource Identifier (URI) so it can be safely sent over the internet.",
    howItWorks: "Non-alphanumeric characters (like spaces, tabs, slashes, or question marks) are replaced with a percent sign % followed by their 2-digit hexadecimal ASCII representation. Alphanumeric characters (A-Z, a-z, 0-9) and characters like -, _, ., ~ are left unchanged.",
    uses: [
      "Formatting key-value query parameters in browser web requests (e.g. ?search=hello%20world).",
      "Structuring form data sent in HTTP POST requests.",
      "Safeguarding special characters in website routing paths."
    ],
    manualMethod: "To encode the string 'A/B' manually:\n\n1. Check each character against the allowed list: 'A' (allowed), '/' (not allowed), 'B' (allowed).\n2. For the forbidden character '/', find its ASCII decimal value: 47.\n3. Convert 47 to its hexadecimal equivalent: 2F.\n4. Replace the '/' character with '%' followed by the hex value: '%2F'.\n5. The resulting URL-encoded string is 'A%2FB'."
  },
  html: {
    name: "HTML Encoding",
    category: "Web",
    description: "HTML Encoding converts reserved HTML markup characters (like <, >, &) into safe character entities (like &lt;, &gt;, &amp;). This ensures the browser displays these characters as text rather than rendering them as actual HTML elements.",
    howItWorks: "The encoder scans the input text. When it detects a reserved character, it replaces it with its corresponding named entity (e.g. &lt;) or its numeric ASCII code point (e.g. &#39;).",
    uses: [
      "Protecting websites against Cross-Site Scripting (XSS) web injection attacks.",
      "Displaying source code tags inside articles or developer blogs.",
      "Printing symbols and accents that aren't available on standard keyboards."
    ],
    manualMethod: "To manually HTML encode the text '<b>' (bold tag):\n\n1. Scan the text for reserved HTML markup characters:\n   - '<' is replaced with its entity: '&lt;'\n   - 'b' is a standard character: 'b'\n   - '>' is replaced with its entity: '&gt;'\n2. The resulting HTML-encoded string is '&lt;b&gt;'."
  },
  rot13: {
    name: "ROT13",
    category: "Ciphers",
    description: "ROT13 (Rotate by 13 places) is a simple substitution cipher. It shifts each letter in the alphabet by 13 positions. Because there are 26 letters in the standard alphabet, applying ROT13 twice restores the original text, making it its own inverse.",
    howItWorks: "It scans the text and checks each letter. If the letter is between A and Z, it shifts it by 13 places, wrapping around to the beginning if it passes the letter Z. Numbers, spaces, and punctuation are ignored.",
    uses: [
      "Hiding answers to puzzles, game hints, or movie spoilers on online message boards.",
      "Basic text obfuscation to make text unreadable at a quick glance.",
      "Educational demonstrations of Caesar ciphers and cryptography basics."
    ],
    manualMethod: "To encode the letter 'G' manually using ROT13:\n\n1. Write out the alphabet from A to Z: A(1), B(2), C(3), D(4), E(5), F(6), G(7)...\n2. Find 'G' at position 7.\n3. Add 13 to the position: 7 + 13 = 20.\n4. Find the letter at position 20: 'T'.\n5. The letter 'G' becomes 'T'. (If the calculation goes past 26, wrap back to 1)."
  },
  xor: {
    name: "XOR",
    category: "Ciphers",
    description: "The XOR cipher is a symmetric encryption algorithm that uses the bitwise Exclusive OR logical operation. It is symmetric because applying the XOR operation with the same key a second time decrypts the data back to its original state.",
    howItWorks: "It performs a bitwise comparison between each byte of the input text and a key byte. For each bit position, if only one of the bits is 1, the output bit is 1. If both bits are 0 or both are 1, the output bit is 0. In this toolkit, a static key of 0x5A (90 in decimal) is used.",
    uses: [
      "Implementing lightweight encryption in resource-constrained hardware.",
      "Obfuscating software signatures to prevent simple antivirus detection.",
      "Calculating parity checks in storage devices (RAID array recovery)."
    ],
    manualMethod: "To manually XOR the letter 'E' (ASCII 69) with the key 90 (0x5A):\n\n1. Convert 'E' (69) to an 8-bit binary string: 01000101.\n2. Convert the key (90) to an 8-bit binary string: 01011010.\n3. Perform the XOR comparison bit by bit (output 1 only if the bits are different):\n   - 0 1 0 0 0 1 0 1 (E)\n   - 0 1 0 1 1 0 1 0 (Key)\n   - ----------------\n   - 0 0 0 1 1 1 1 1 (Result)\n4. Convert the binary result 00011111 to hexadecimal: 1F."
  },
  sha256: {
    name: "SHA-256",
    category: "Hashing",
    description: "SHA-256 (Secure Hash Algorithm 2) is a cryptographic hash function that takes an input string and generates a fixed-size 256-bit (32-byte) digital fingerprint. It is a one-way function, meaning it is impossible to reconstruct the original input from the hash value.",
    howItWorks: "It splits the input data into 512-bit blocks, applies padding, and processes them through 64 rounds of bitwise operations (like AND, XOR, shifts, and rotations). A tiny change in the input produces a completely different hash output (the avalanche effect).",
    uses: [
      "Verifying the integrity of downloaded files and software updates.",
      "Hashing user passwords securely before storing them in database tables.",
      "Generating blocks, proof-of-work, and transaction IDs in blockchains (like Bitcoin)."
    ],
    manualMethod: "SHA-256 cannot be computed manually. The algorithm involves hundreds of complex mathematical rotations and modular additions across 64 steps for each block of data. It was designed to be computed by computers."
  },
  md5: {
    name: "MD5",
    category: "Hashing",
    description: "MD5 (Message-Digest Algorithm 5) is a widely used cryptographic hash function that produces a 128-bit (16-byte) hash value, represented as a 32-character hexadecimal string. MD5 is now cryptographically broken and vulnerable to collision attacks, but it is still used for simple checksum checks.",
    howItWorks: "It processes the input in 512-bit blocks, using four rounds of operations with constants. It combines the values into four 32-bit registers to produce the final 32-character hexadecimal hash.",
    uses: [
      "Generating file checksums to verify that files were not corrupted during transmission.",
      "Identifying duplicate files in a filesystem by comparing their hashes.",
      "Verifying API request signatures in legacy integrations."
    ],
    manualMethod: "Like SHA-256, MD5 is too mathematically complex to calculate manually. It requires multiple rounds of bitwise logic (F, G, H, I functions) and modular additions."
  }
};
