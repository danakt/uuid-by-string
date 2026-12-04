var lib = require('./lib');
var md5 = require('./md5');
var sha1 = require('./sha1');

/** Uin8Array with zero items */
var EMPTY_UINT8_ARRAY = new Uint8Array(0);

/**
 * Generates the Name-Based UUID v3 and v5.
 *
 * With a namespace, output is compliant with RFC 9562 (formerly RFC 4122).
 * Without a namespace, only the name is hashed: this is not described by the
 * RFC, but for v3 it matches Java's `UUID.nameUUIDFromBytes`.
 * https://www.rfc-editor.org/rfc/rfc9562#section-5.3
 * @param {string} target Hashing target
 * @param {string} [namespace] Namespace UUID, e.g. `generateUuid.DNS`
 * @param {3|5} [version=5] Version of UUID. Available versions are 3 and 5.
 * The version is responsible for the hashing algorithm: version 3 uses MD5,
 * and version 5 uses SHA-1. Default is 5.
 * @returns {string} UUID
 */
function generateUuid(target, namespace, version) {
  if (typeof target !== 'string') {
    throw TypeError('Value must be string');
  }

  if (typeof namespace === 'number') {
    return generateUuid(target, undefined, namespace);
  }

  if (version == null) {
    return generateUuid(target, namespace, 5);
  }

  if (version !== 3 && version !== 5) {
    throw TypeError('Version of UUID can be only 3 or 5');
  }

  // Parsing target chars
  var targetCharBuffer = lib.stringToCharBuffer(target);
  var namespaceCharBuffer = typeof namespace === 'string' ? lib.parseUuid(namespace) : EMPTY_UINT8_ARRAY;

  // Concatenation two buffers of strings to one
  var buffer = lib.concatBuffers(namespaceCharBuffer, targetCharBuffer);

  // Getting hash
  var hash = version === 3 ? md5(buffer) : sha1(buffer);

  return lib.hashToUuid(hash, version);
}

/**
 * Standard namespace IDs defined by RFC 9562 (formerly RFC 4122)
 * https://www.rfc-editor.org/rfc/rfc9562#section-6.6
 */
generateUuid.NIL = '00000000-0000-0000-0000-000000000000';
generateUuid.DNS = '6ba7b810-9dad-11d1-80b4-00c04fd430c8';
generateUuid.URL = '6ba7b811-9dad-11d1-80b4-00c04fd430c8';
generateUuid.OID = '6ba7b812-9dad-11d1-80b4-00c04fd430c8';
generateUuid.X500 = '6ba7b814-9dad-11d1-80b4-00c04fd430c8';

/**
 * Export module
 */
module.exports = generateUuid;
