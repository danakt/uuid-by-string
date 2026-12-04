/**
 * Generates the Name-Based UUID v3 and v5.
 *
 * With a namespace, output is compliant with RFC 9562 (formerly RFC 4122).
 * Without a namespace, only the name is hashed: this is not described by the
 * RFC, but for v3 it matches Java's `UUID.nameUUIDFromBytes`.
 * https://www.rfc-editor.org/rfc/rfc9562#section-5.3
 * @param {string} target Hashing target
 * @param {string} [namespace] Namespace UUID, e.g. `getUuidByString.DNS`
 * @param {3|5} [version=5] Version of UUID. Available versions are 3 and 5.
 * The version is responsible for the hashing algorithm: version 3 uses MD5,
 * and version 5 uses SHA-1. Default is 5.
 * @returns {string} UUID
 */
declare function getUuidByString(target: string, namespace?: string, version?: 3 | 5): string
declare function getUuidByString(target: string, version?: 3 | 5): string

declare namespace getUuidByString {
  /** Nil UUID: `00000000-0000-0000-0000-000000000000` */
  const NIL: string
  /** Namespace for fully-qualified domain names */
  const DNS: string
  /** Namespace for URLs */
  const URL: string
  /** Namespace for ISO OIDs */
  const OID: string
  /** Namespace for X.500 DNs */
  const X500: string
}

export = getUuidByString
