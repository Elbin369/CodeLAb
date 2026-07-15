
function textToUint8Array(text) {
  return new TextEncoder().encode(text);
}
function uint8ArrayToText(bytes) {
  return new TextDecoder().decode(bytes);
}

//  MD5 
function md5Async(text) {
  return Promise.resolve(md5(text));
}
function md5(text) {
  function rotateLeft(lValue, iShiftBits) {
    return (lValue << iShiftBits) | (lValue >>> (32 - iShiftBits));
  }
  function addUnsigned(lX, lY) {
    const lX4 = lX & 0x40000000;
    const lY4 = lY & 0x40000000;
    const lX8 = lX & 0x80000000;
    const lY8 = lY & 0x80000000;
    const lResult = (lX & 0x3fffffff) + (lY & 0x3fffffff);
    if (lX4 & lY4) {
      return lResult ^ 0x80000000 ^ lX8 ^ lY8;
    }
    if (lX4 | lY4) {
      if (lResult & 0x40000000) {
        return lResult ^ 0xc0000000 ^ lX8 ^ lY8;
      }
      return lResult ^ 0x40000000 ^ lX8 ^ lY8;
    }
    return lResult ^ lX8 ^ lY8;
  }
  function f(x, y, z) {
    return (x & y) | (~x & z);
  }
  function g(x, y, z) {
    return (x & z) | (y & ~z);
  }
  function h(x, y, z) {
    return x ^ y ^ z;
  }
  function i(x, y, z) {
    return y ^ (x | ~z);
  }
  function ff(a, b, c, d, x, s, ac) {
    a = addUnsigned(a, addUnsigned(addUnsigned(f(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }
  function gg(a, b, c, d, x, s, ac) {
    a = addUnsigned(a, addUnsigned(addUnsigned(g(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }
  function hh(a, b, c, d, x, s, ac) {
    a = addUnsigned(a, addUnsigned(addUnsigned(h(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }
  function ii(a, b, c, d, x, s, ac) {
    a = addUnsigned(a, addUnsigned(addUnsigned(i(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }
  function convertToWordArray(str) {
    const lWordCount = [];
    const lMessageLength = str.length;
    const lNumberOfWordsTemp1 = (lMessageLength + 8) >>> 6;
    const lNumberOfWords = (lNumberOfWordsTemp1 + 1) * 16;
    for (let i = 0; i < lNumberOfWords; i += 1) {
      lWordCount[i] = 0;
    }
    let lBytePosition = 0;
    let lByteCount = 0;
    while (lByteCount < lMessageLength) {
      const wordCountIndex = lByteCount >>> 2;
      lBytePosition = (lByteCount % 4) * 8;
      lWordCount[wordCountIndex] |= str.charCodeAt(lByteCount) << lBytePosition;
      lByteCount += 1;
    }
    const wordCountIndex = lByteCount >>> 2;
    lBytePosition = (lByteCount % 4) * 8;
    lWordCount[wordCountIndex] |= 0x80 << lBytePosition;
    lWordCount[lNumberOfWords - 2] = lMessageLength << 3;
    lWordCount[lNumberOfWords - 1] = lMessageLength >>> 29;
    return lWordCount;
  }
  function wordToHex(lValue) {
    let wordToHexValue = '';
    let wordToHexValueTemp = '';
    for (let lCount = 0; lCount <= 3; lCount += 1) {
      wordToHexValueTemp = (lValue >>> (lCount * 8)) & 255;
      wordToHexValue += ('0' + wordToHexValueTemp.toString(16)).slice(-2);
    }
    return wordToHexValue;
  }
  function utf8Encode(str) {
    return unescape(encodeURIComponent(str));
  }
  const x = convertToWordArray(utf8Encode(text));
  let a = 0x67452301;
  let b = 0xefcdab89;
  let c = 0x98badcfe;
  let d = 0x10325476;
  for (let k = 0; k < x.length; k += 16) {
    const aa = a;
    const bb = b;
    const cc = c;
    const dd = d;
    a = ff(a, b, c, d, x[k + 0], 7, 0xd76aa478);
    d = ff(d, a, b, c, x[k + 1], 12, 0xe8c7b756);
    c = ff(c, d, a, b, x[k + 2], 17, 0x242070db);
    b = ff(b, c, d, a, x[k + 3], 22, 0xc1bdceee);
    a = ff(a, b, c, d, x[k + 4], 7, 0xf57c0faf);
    d = ff(d, a, b, c, x[k + 5], 12, 0x4787c62a);
    c = ff(c, d, a, b, x[k + 6], 17, 0xa8304613);
    b = ff(b, c, d, a, x[k + 7], 22, 0xfd469501);
    a = ff(a, b, c, d, x[k + 8], 7, 0x698098d8);
    d = ff(d, a, b, c, x[k + 9], 12, 0x8b44f7af);
    c = ff(c, d, a, b, x[k + 10], 17, 0xffff5bb1);
    b = ff(b, c, d, a, x[k + 11], 22, 0x895cd7be);
    a = ff(a, b, c, d, x[k + 12], 7, 0x6b901122);
    d = ff(d, a, b, c, x[k + 13], 12, 0xfd987193);
    c = ff(c, d, a, b, x[k + 14], 17, 0xa679438e);
    b = ff(b, c, d, a, x[k + 15], 22, 0x49b40821);
    a = gg(a, b, c, d, x[k + 1], 5, 0xf61e2562);
    d = gg(d, a, b, c, x[k + 6], 9, 0xc040b340);
    c = gg(c, d, a, b, x[k + 11], 14, 0x265e5a51);
    b = gg(b, c, d, a, x[k + 0], 20, 0xe9b6c7aa);
    a = gg(a, b, c, d, x[k + 5], 5, 0xd62f105d);
    d = gg(d, a, b, c, x[k + 10], 9, 0x02441453);
    c = gg(c, d, a, b, x[k + 15], 14, 0xd8a1e681);
    b = gg(b, c, d, a, x[k + 4], 20, 0xe7d3fbc8);
    a = gg(a, b, c, d, x[k + 9], 5, 0x21e1cde6);
    d = gg(d, a, b, c, x[k + 14], 9, 0xc33707d6);
    c = gg(c, d, a, b, x[k + 3], 14, 0xf4d50d87);
    b = gg(b, c, d, a, x[k + 8], 20, 0x455a14ed);
    a = gg(a, b, c, d, x[k + 13], 5, 0xa9e3e905);
    d = gg(d, a, b, c, x[k + 2], 9, 0xfcefa3f8);
    c = gg(c, d, a, b, x[k + 7], 14, 0x676f02d9);
    b = gg(b, c, d, a, x[k + 12], 20, 0x8d2a4c8a);
    a = hh(a, b, c, d, x[k + 5], 4, 0xfffa3942);
    d = hh(d, a, b, c, x[k + 8], 11, 0x8771f681);
    c = hh(c, d, a, b, x[k + 11], 16, 0x6d9d6122);
    b = hh(b, c, d, a, x[k + 14], 23, 0xfde5380c);
    a = hh(a, b, c, d, x[k + 1], 4, 0xa4beea44);
    d = hh(d, a, b, c, x[k + 4], 11, 0x4bdecfa9);
    c = hh(c, d, a, b, x[k + 7], 16, 0xf6bb4b60);
    b = hh(b, c, d, a, x[k + 10], 23, 0xbebfbc70);
    a = hh(a, b, c, d, x[k + 13], 4, 0x289b7ec6);
    d = hh(d, a, b, c, x[k + 0], 11, 0xeaa127fa);
    c = hh(c, d, a, b, x[k + 3], 16, 0xd4ef3085);
    b = hh(b, c, d, a, x[k + 6], 23, 0x04881d05);
    a = hh(a, b, c, d, x[k + 9], 4, 0xd9d4d039);
    d = hh(d, a, b, c, x[k + 12], 11, 0xe6db99e5);
    c = hh(c, d, a, b, x[k + 15], 16, 0x1fa27cf8);
    b = hh(b, c, d, a, x[k + 2], 23, 0xc4ac5665);
    a = ii(a, b, c, d, x[k + 0], 6, 0xf4292244);
    d = ii(d, a, b, c, x[k + 7], 10, 0x432aff97);
    c = ii(c, d, a, b, x[k + 14], 15, 0xab9423a7);
    b = ii(b, c, d, a, x[k + 5], 21, 0xfc93a039);
    a = ii(a, b, c, d, x[k + 12], 6, 0x655b59c3);
    d = ii(d, a, b, c, x[k + 3], 10, 0x8f0ccc92);
    c = ii(c, d, a, b, x[k + 10], 15, 0xffeff47d);
    b = ii(b, c, d, a, x[k + 1], 21, 0x85845dd1);
    a = ii(a, b, c, d, x[k + 8], 6, 0x6fa87e4f);
    d = ii(d, a, b, c, x[k + 15], 10, 0xfe2ce6e0);
    c = ii(c, d, a, b, x[k + 6], 15, 0xa3014314);
    b = ii(b, c, d, a, x[k + 13], 21, 0x4e0811a1);
    a = ii(a, b, c, d, x[k + 4], 6, 0xf7537e82);
    d = ii(d, a, b, c, x[k + 11], 10, 0xbd3af235);
    c = ii(c, d, a, b, x[k + 2], 15, 0x2ad7d2bb);
    b = ii(b, c, d, a, x[k + 9], 21, 0xeb86d391);
    a = addUnsigned(a, aa);
    b = addUnsigned(b, bb);
    c = addUnsigned(c, cc);
    d = addUnsigned(d, dd);
  }
  return (wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d)).toLowerCase();
}
// SHA-256 (Web Crypto) 
function sha256Async(text) {
  const data = new TextEncoder().encode(text);
  return crypto.subtle.digest('SHA-256', data).then(hash =>
    Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('')
  );
}

// Base Alphabets 
const alphabets = {
  base58: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
  base62: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  base64: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
  base32: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"
};

//  Generic BigInt Conversion 
function bytesToBigInt(bytes) {
  let bi = 0n;
  for (const b of bytes) bi = (bi << 8n) + BigInt(b);
  return bi;
}
function bigIntToBytes(bi) {
  let hex = bi.toString(16);
  if (hex.length % 2) hex = '0' + hex;
  const len = hex.length / 2;
  const arr = new Uint8Array(len);
  for (let i = 0; i < len; i++) arr[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return arr;
}

// Standard Encoders
function encodeStandard(base, bytes) {
  return bytesToBigInt(bytes).toString(base);
}
function decodeStandard(base, str) {
  const cleaned = str.replace(/\s+/g, '');
  let bi = 0n;
  for (const ch of cleaned) {
    const digit = parseInt(ch, base);
    if (isNaN(digit) || digit >= base) throw new Error(`Invalid digit '${ch}' for base ${base}`);
    bi = bi * BigInt(base) + BigInt(digit);
  }
  return bigIntToBytes(bi);
}

//  Base64
function encodeBase64(bytes) {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}
function decodeBase64(str) {
  const binary = atob(str);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

//  Base85 
function encodeBase85(bytes) {
  const charset = "!\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~";
  let bi = bytesToBigInt(bytes);
  if (bi === 0n) return charset[0];
  let result = '';
  const base = 85n;
  while (bi > 0n) {
    const mod = bi % base;
    bi = bi / base;
    result = charset[Number(mod)] + result;
  }
  return result;
}
function decodeBase85(str) {
  const charset = "!\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~";
  let bi = 0n;
  const base = 85n;
  for (const ch of str) {
    const idx = charset.indexOf(ch);
    if (idx === -1) throw new Error('Invalid Base85 character');
    bi = bi * base + BigInt(idx);
  }
  return bigIntToBytes(bi);
}

//  Base58 
function encodeBase58(bytes) {
  let bi = bytesToBigInt(bytes);
  const alphabet = alphabets.base58;
  if (bi === 0n) return alphabet[0];
  let result = '';
  while (bi > 0n) {
    const mod = bi % 58n;
    bi = bi / 58n;
    result = alphabet[Number(mod)] + result;
  }
  return result;
}
function decodeBase58(str) {
  const alphabet = alphabets.base58;
  let bi = 0n;
  for (const ch of str) {
    const idx = alphabet.indexOf(ch);
    if (idx === -1) throw new Error('Invalid Base58 character');
    bi = bi * 58n + BigInt(idx);
  }
  return bigIntToBytes(bi);
}

// Base62 
function encodeBase62(bytes) {
  let bi = bytesToBigInt(bytes);
  const alphabet = alphabets.base62;
  if (bi === 0n) return alphabet[0];
  let result = '';
  while (bi > 0n) {
    const mod = bi % 62n;
    bi = bi / 62n;
    result = alphabet[Number(mod)] + result;
  }
  return result;
}
function decodeBase62(str) {
  const alphabet = alphabets.base62;
  let bi = 0n;
  for (const ch of str) {
    const idx = alphabet.indexOf(ch);
    if (idx === -1) throw new Error('Invalid Base62 character');
    bi = bi * 62n + BigInt(idx);
  }
  return bigIntToBytes(bi);
}

// Base32 
function encodeBase32(bytes) {
  const alphabet = alphabets.base32;
  let bits = 0, value = 0, output = '';
  for (const b of bytes) {
    value = (value << 8) | b;
    bits += 8;
    while (bits >= 5) {
      output += alphabet[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += alphabet[(value << (5 - bits)) & 31];
  }
  return output;
}


function decodeBase32(str) {
  const alphabet = alphabets.base32;
  let bits = 0, value = 0, output = [];
  for (const ch of str.replace(/=+$/g, '')) {
    const idx = alphabet.indexOf(ch.toUpperCase());
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      output.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return new Uint8Array(output);
}

//  Public API 
const converter = {
  textToBase(text, method) {
    const bytes = textToUint8Array(text);
    switch (method) {
      case 'binary':
      case 'octal':
      case 'decimal':
      case 'hex': {
        const info = {
          binary: { base: 2, pad: 8 },
          octal: { base: 8, pad: 3 },
          decimal: { base: 10, pad: 3 },
          hex: { base: 16, pad: 2 }
        }[method];
        return Array.from(bytes).map(b => b.toString(info.base).padStart(info.pad, '0')).join(' ');
      }
      case 'base32': return encodeBase32(bytes);
      case 'base58': return encodeBase58(bytes);
      case 'base62': return encodeBase62(bytes);
      case 'base64': return encodeBase64(bytes);
      case 'base64url': {
        const b64 = encodeBase64(bytes);
        return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
      }
      case 'base85': return encodeBase85(bytes);
      case 'url': return encodeURIComponent(text);
      case 'html': {
        const div = document.createElement('div');
        div.innerText = text;
        return div.innerHTML;
      }
      case 'rot13': {
        return text.replace(/[a-zA-Z]/g, c => {
          const base = c <= 'Z' ? 90 : 122;
          const code = c.charCodeAt(0) + 13;
          return String.fromCharCode(code <= base ? code : code - 26);
        });
      }
      case 'xor': {
        const key = 0x5A;
        return Array.from(bytes).map(b => (b ^ key).toString(16).padStart(2, '0')).join(' ');
      }
      case 'sha256': return sha256Async(text);
      case 'md5': return md5Async(text);
      default: throw new Error('Unsupported method');
    }
  },
  baseToText(encoded, method) {
    const numericMap = { binary: 2, octal: 8, decimal: 10, hex: 16 };
    if (numericMap[method]) {
      const base = numericMap[method];
      let parts = encoded.trim().split(/\s+/).filter(Boolean);
      if (parts.length === 1) {
        const chunkSize = method === 'binary' ? 8 : method === 'hex' ? 2 : 3;
        const str = parts[0];
        if (str.length % chunkSize === 0) {
          parts = [];
          for (let i = 0; i < str.length; i += chunkSize) parts.push(str.substr(i, chunkSize));
        }
      }
      const bytes = new Uint8Array(parts.map(p => parseInt(p, base)));
      return uint8ArrayToText(bytes);
    }
    switch (method) {
      case 'base32': return uint8ArrayToText(decodeBase32(encoded));
      case 'base58': return uint8ArrayToText(decodeBase58(encoded));
      case 'base62': return uint8ArrayToText(decodeBase62(encoded));
      case 'base64': return uint8ArrayToText(decodeBase64(encoded));
      case 'base64url': {
        const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
        const pad = b64.length % 4;
        const padded = b64 + (pad ? '===='.slice(pad) : '');
        return uint8ArrayToText(decodeBase64(padded));
      }
      case 'base85': return uint8ArrayToText(decodeBase85(encoded));
      case 'url': return decodeURIComponent(encoded);
      case 'html': {
        const div = document.createElement('div');
        div.innerHTML = encoded;
        return div.innerText;
      }
      case 'rot13': {
        return encoded.replace(/[a-zA-Z]/g, c => {
          const base = c <= 'Z' ? 90 : 122;
          const code = c.charCodeAt(0) + 13;
          return String.fromCharCode(code <= base ? code : code - 26);
        });
      }
      case 'xor': {
        const key = 0x5A;
        const parts = encoded.trim().split(/\s+/);
        return parts.map(p => String.fromCharCode(parseInt(p, 16) ^ key)).join('');
      }
      case 'sha256':
      case 'md5':
        throw new Error('Decoding hashes is not supported');
      default: throw new Error('Unsupported method');
    }
  }
};

// UI Interaction 
window.addEventListener('DOMContentLoaded', () => {
  const inputArea = document.getElementById('input-area');
  const outputArea = document.getElementById('output-area');
  const directionSelect = document.getElementById('direction-select');
  const baseSelect = document.getElementById('base-select');
  const validationMsg = document.getElementById('validation-msg');
  const copyBtn = document.getElementById('copy-btn');
  const swapBtn = document.getElementById('swap-btn');
  const clearBtn = document.getElementById('clear-btn');

  function getBase() { return baseSelect.value; }
  function updateResult() {
    const txt = inputArea.value;
    const base = getBase();
    const direction = directionSelect.value;
    if (!txt) { outputArea.value = ''; validationMsg.textContent = ''; return; }
    try {
      const res = direction === 'encode' ? converter.textToBase(txt, base) : converter.baseToText(txt, base);
      if (res instanceof Promise) {
        res.then(v => outputArea.value = v).catch(e => validationMsg.textContent = e.message);
      } else {
        outputArea.value = res;
      }
      validationMsg.textContent = '';
    } catch (e) {
      validationMsg.textContent = e.message;
    }
  }

  inputArea.addEventListener('input', updateResult);
  baseSelect.addEventListener('change', updateResult);
  directionSelect.addEventListener('change', () => { outputArea.value = ''; validationMsg.textContent = ''; updateResult(); });
  copyBtn.addEventListener('click', () => { outputArea.select(); document.execCommand('copy'); });
  swapBtn.addEventListener('click', () => {
    const tmp = inputArea.value;
    inputArea.value = outputArea.value;
    outputArea.value = tmp;
    directionSelect.value = directionSelect.value === 'encode' ? 'decode' : 'encode';
    updateResult();
  });
  clearBtn.addEventListener('click', () => { inputArea.value = ''; outputArea.value = ''; validationMsg.textContent = ''; });

  // Toolkit Filter & Search Logic
  const searchInput = document.getElementById('search-input');
  const filterTags = document.querySelectorAll('.filter-tag');
  const detailCards = document.querySelectorAll('.detail-card');

  function filterTools() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    let activeFilter = 'all';
    filterTags.forEach(tag => {
      if (tag.classList.contains('active')) {
        activeFilter = tag.getAttribute('data-filter') || 'all';
      }
    });

    detailCards.forEach(card => {
      const titleEl = card.querySelector('h3');
      const descEl = card.querySelector('p');
      const title = titleEl ? titleEl.textContent.toLowerCase() : '';
      const desc = descEl ? descEl.textContent.toLowerCase() : '';
      const category = card.getAttribute('data-category') || '';
      
      const matchesSearch = title.includes(query) || desc.includes(query);
      const matchesFilter = activeFilter === 'all' || category === activeFilter;

      if (matchesSearch && matchesFilter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterTools);
  }

  filterTags.forEach(tag => {
    tag.addEventListener('click', () => {
      filterTags.forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      filterTools();
    });
  });

  // Handle click on detail cards to open tool details page
  detailCards.forEach(card => {
    card.addEventListener('click', () => {
      const toolId = card.getAttribute('data-tool');
      if (toolId) {
        window.location.href = `details.html?tool=${toolId}`;
      }
    });
  });

  // Initialize UI
  updateResult();
});
