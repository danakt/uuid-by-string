/**
 * MD5 hash function according to RFC 1321
 * https://www.rfc-editor.org/rfc/rfc1321
 *
 * A minimal implementation for the library's needs: hashes a whole byte
 * buffer at once. Works in any environment, has no dependencies and does not
 * use `eval` or Node.js modules.
 */

/** Per-round shift amounts */
var SHIFTS = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];

/**
 * Constants T[1..64] from RFC 1321, section 3.4: floor(abs(sin(i)) * 2^32).
 * Hard-coded because Math.sin precision is implementation-defined.
 */
var K = new Int32Array([
  0xd76aa478, 0xe8c7b756, 0x242070db, 0xc1bdceee,
  0xf57c0faf, 0x4787c62a, 0xa8304613, 0xfd469501,
  0x698098d8, 0x8b44f7af, 0xffff5bb1, 0x895cd7be,
  0x6b901122, 0xfd987193, 0xa679438e, 0x49b40821,
  0xf61e2562, 0xc040b340, 0x265e5a51, 0xe9b6c7aa,
  0xd62f105d, 0x02441453, 0xd8a1e681, 0xe7d3fbc8,
  0x21e1cde6, 0xc33707d6, 0xf4d50d87, 0x455a14ed,
  0xa9e3e905, 0xfcefa3f8, 0x676f02d9, 0x8d2a4c8a,
  0xfffa3942, 0x8771f681, 0x6d9d6122, 0xfde5380c,
  0xa4beea44, 0x4bdecfa9, 0xf6bb4b60, 0xbebfbc70,
  0x289b7ec6, 0xeaa127fa, 0xd4ef3085, 0x04881d05,
  0xd9d4d039, 0xe6db99e5, 0x1fa27cf8, 0xc4ac5665,
  0xf4292244, 0x432aff97, 0xab9423a7, 0xfc93a039,
  0x655b59c3, 0x8f0ccc92, 0xffeff47d, 0x85845dd1,
  0x6fa87e4f, 0xfe2ce6e0, 0xa3014314, 0x4e0811a1,
  0xf7537e82, 0xbd3af235, 0x2ad7d2bb, 0xeb86d391,
]);

/**
 * Generates MD5 hash
 * @param {Uint8Array} bytes Message bytes
 * @returns {Uint8Array} 16-byte hash
 */
function md5(bytes) {
  var length = bytes.length;

  // Padding: the message, a single 0x80 byte, zeros and the 64-bit
  // little-endian message length in bits, to a multiple of 64 bytes
  var paddedLength = (((length + 8) >>> 6) + 1) << 6;
  var message = new Uint8Array(paddedLength);
  var bitLengthLow = (length << 3) >>> 0;
  var bitLengthHigh = Math.floor(length / 0x20000000);
  var i;

  message.set(bytes);
  message[length] = 0x80;

  for (i = 0; i < 4; i++) {
    message[paddedLength - 8 + i] = (bitLengthLow >>> (8 * i)) & 0xff;
    message[paddedLength - 4 + i] = (bitLengthHigh >>> (8 * i)) & 0xff;
  }

  var a0 = 0x67452301;
  var b0 = 0xefcdab89 | 0;
  var c0 = 0x98badcfe | 0;
  var d0 = 0x10325476;
  var words = new Int32Array(16);

  for (var offset = 0; offset < paddedLength; offset += 64) {
    for (i = 0; i < 16; i++) {
      var p = offset + i * 4;
      words[i] = message[p] | (message[p + 1] << 8) | (message[p + 2] << 16) | (message[p + 3] << 24);
    }

    var a = a0;
    var b = b0;
    var c = c0;
    var d = d0;

    for (i = 0; i < 64; i++) {
      var f;
      var g;

      if (i < 16) {
        f = (b & c) | (~b & d);
        g = i;
      } else if (i < 32) {
        f = (d & b) | (~d & c);
        g = (5 * i + 1) & 15;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = (3 * i + 5) & 15;
      } else {
        f = c ^ (b | ~d);
        g = (7 * i) & 15;
      }

      var sum = (a + f + K[i] + words[g]) | 0;
      var shift = SHIFTS[((i >> 4) << 2) | (i & 3)];

      a = d;
      d = c;
      c = b;
      b = (b + ((sum << shift) | (sum >>> (32 - shift)))) | 0;
    }

    a0 = (a0 + a) | 0;
    b0 = (b0 + b) | 0;
    c0 = (c0 + c) | 0;
    d0 = (d0 + d) | 0;
  }

  // Output: a0, b0, c0, d0 as little-endian bytes
  var state = [a0, b0, c0, d0];
  var out = new Uint8Array(16);

  for (i = 0; i < 16; i++) {
    out[i] = (state[i >> 2] >>> (8 * (i & 3))) & 0xff;
  }

  return out;
}

module.exports = md5;
