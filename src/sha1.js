/**
 * SHA-1 hash function according to FIPS 180-4
 * https://csrc.nist.gov/pubs/fips/180-4/upd1/final
 *
 * A minimal implementation for the library's needs: hashes a whole byte
 * buffer at once. Works in any environment, has no dependencies and does not
 * use `eval` or Node.js modules.
 */

/**
 * Generates SHA-1 hash
 * @param {Uint8Array} bytes Message bytes
 * @returns {Uint8Array} 20-byte hash
 */
function sha1(bytes) {
  var length = bytes.length;

  // Padding: the message, a single 0x80 byte, zeros and the 64-bit
  // big-endian message length in bits, to a multiple of 64 bytes
  var paddedLength = (((length + 8) >>> 6) + 1) << 6;
  var message = new Uint8Array(paddedLength);
  var bitLengthLow = (length << 3) >>> 0;
  var bitLengthHigh = Math.floor(length / 0x20000000);
  var i;

  message.set(bytes);
  message[length] = 0x80;

  for (i = 0; i < 4; i++) {
    message[paddedLength - 1 - i] = (bitLengthLow >>> (8 * i)) & 0xff;
    message[paddedLength - 5 - i] = (bitLengthHigh >>> (8 * i)) & 0xff;
  }

  var h0 = 0x67452301;
  var h1 = 0xefcdab89 | 0;
  var h2 = 0x98badcfe | 0;
  var h3 = 0x10325476;
  var h4 = 0xc3d2e1f0 | 0;
  var words = new Int32Array(80);

  for (var offset = 0; offset < paddedLength; offset += 64) {
    for (i = 0; i < 16; i++) {
      var p = offset + i * 4;
      words[i] = (message[p] << 24) | (message[p + 1] << 16) | (message[p + 2] << 8) | message[p + 3];
    }

    for (i = 16; i < 80; i++) {
      var w = words[i - 3] ^ words[i - 8] ^ words[i - 14] ^ words[i - 16];
      words[i] = (w << 1) | (w >>> 31);
    }

    var a = h0;
    var b = h1;
    var c = h2;
    var d = h3;
    var e = h4;

    for (i = 0; i < 80; i++) {
      var f;
      var k;

      if (i < 20) {
        f = (b & c) | (~b & d);
        k = 0x5a827999;
      } else if (i < 40) {
        f = b ^ c ^ d;
        k = 0x6ed9eba1;
      } else if (i < 60) {
        f = (b & c) | (b & d) | (c & d);
        k = 0x8f1bbcdc | 0;
      } else {
        f = b ^ c ^ d;
        k = 0xca62c1d6 | 0;
      }

      var temp = (((a << 5) | (a >>> 27)) + f + e + k + words[i]) | 0;

      e = d;
      d = c;
      c = (b << 30) | (b >>> 2);
      b = a;
      a = temp;
    }

    h0 = (h0 + a) | 0;
    h1 = (h1 + b) | 0;
    h2 = (h2 + c) | 0;
    h3 = (h3 + d) | 0;
    h4 = (h4 + e) | 0;
  }

  // Output: h0..h4 as big-endian bytes
  var state = [h0, h1, h2, h3, h4];
  var out = new Uint8Array(20);

  for (i = 0; i < 20; i++) {
    out[i] = (state[i >> 2] >>> (24 - 8 * (i & 3))) & 0xff;
  }

  return out;
}

module.exports = sha1;
