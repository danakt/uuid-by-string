const crypto = require('crypto');
const md5 = require('../src/md5');
const sha1 = require('../src/sha1');
const { stringToCharBuffer } = require('../src/lib');
const pkg = require('../package.json');

const hex = (buf) => Buffer.from(buf).toString('hex');
const ascii = (str) => stringToCharBuffer(str);

/** Deterministic pseudo-random bytes, so failures are reproducible */
function pseudoRandomBytes(length, seed) {
  const out = new Uint8Array(length);
  let state = seed >>> 0;

  for (let i = 0; i < length; i++) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    out[i] = state >>> 24;
  }

  return out;
}

describe('dependencies', () => {
  test('should have no runtime dependencies', () => {
    expect(pkg.dependencies || {}).toEqual({});
  });
});

describe('md5', () => {
  // RFC 1321, appendix A.5
  test.each([
    ['', 'd41d8cd98f00b204e9800998ecf8427e'],
    ['a', '0cc175b9c0f1b6a831c399e269772661'],
    ['abc', '900150983cd24fb0d6963f7d28e17f72'],
    ['message digest', 'f96b697d7cb7938d525a2f31aaf161d0'],
    ['abcdefghijklmnopqrstuvwxyz', 'c3fcd3d76192e4007dfb496cca67e13b'],
    ['ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789', 'd174ab98d277d9f5a5611c2c9f419d9f'],
    ['1234567890'.repeat(8), '57edf4a22be3c955ac49da2e2107b67a'],
  ])('should match RFC 1321 test vector %#', (input, expected) => {
    expect(hex(md5(ascii(input)))).toBe(expected);
  });

  test('should match node:crypto for inputs of 0-300 bytes', () => {
    for (let length = 0; length <= 300; length++) {
      const input = pseudoRandomBytes(length, length);
      const expected = crypto.createHash('md5').update(input).digest('hex');

      expect(hex(md5(input))).toBe(expected);
    }
  });

  test('should match node:crypto for a 1 MB input', () => {
    const input = pseudoRandomBytes(1024 * 1024, 42);

    expect(hex(md5(input))).toBe(crypto.createHash('md5').update(input).digest('hex'));
  });
});

describe('sha1', () => {
  // FIPS 180 examples
  test.each([
    ['', 'da39a3ee5e6b4b0d3255bfef95601890afd80709'],
    ['abc', 'a9993e364706816aba3e25717850c26c9cd0d89d'],
    ['abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq', '84983e441c3bd26ebaae4aa1f95129e5e54670f1'],
    ['a'.repeat(1000000), '34aa973cd4c4daa4f61eeb2bdbad27316534016f'],
  ])('should match FIPS 180 test vector %#', (input, expected) => {
    expect(hex(sha1(ascii(input)))).toBe(expected);
  });

  test('should match node:crypto for inputs of 0-300 bytes', () => {
    for (let length = 0; length <= 300; length++) {
      const input = pseudoRandomBytes(length, length);
      const expected = crypto.createHash('sha1').update(input).digest('hex');

      expect(hex(sha1(input))).toBe(expected);
    }
  });

  test('should match node:crypto for a 1 MB input', () => {
    const input = pseudoRandomBytes(1024 * 1024, 42);

    expect(hex(sha1(input))).toBe(crypto.createHash('sha1').update(input).digest('hex'));
  });
});
