# Changelog

## [4.1.0] - 2026-12-05

### Added

- Standard namespace constants: `getUuid.NIL`, `getUuid.DNS`, `getUuid.URL`, `getUuid.OID` and `getUuid.X500` ([#35](https://github.com/danakt/uuid-by-string/issues/35)).

### Changed

- MD5 and SHA-1 are now implemented inside the library instead of using `js-md5` and `js-sha1`. The package has no dependencies, does not use `eval` or Node.js APIs, and works in Cloudflare Workers and browsers ([#24](https://github.com/danakt/uuid-by-string/issues/24)). Output is unchanged.
- Version 5 (default) is up to 2.2× faster; version 3 is up to 1.1× faster.

### Fixed

- TypeScript typings documented the wrong default version (3 instead of 5).

### Removed

- Internal `md5Hash` and `sha1Hash` are no longer exported from `src/lib`. They were never part of the public API.

### Docs

- Documented RFC compliance: without a namespace, only the name is hashed. This is not described by the RFC, but for version 3 it matches Java's `UUID.nameUUIDFromBytes` ([#35](https://github.com/danakt/uuid-by-string/issues/35)).

## [4.0.0] - 2022-09-05

### Breaking changes

- The `namespace` argument is now parsed as a UUID, as RFC 4122 requires. Previously it was hashed as plain text. Output for calls with a namespace has changed, and a namespace that is not a UUID of versions 1–5 now throws `TypeError: Invalid UUID`.
- Strings are now encoded as UTF-8 before hashing. Previously, characters outside ASCII could produce the same UUID ([#19](https://github.com/danakt/uuid-by-string/issues/19)). Output for strings with any non-ASCII characters has changed. Output for ASCII strings without a namespace is unchanged.
- Strings containing unpaired surrogates (e.g. `'\uD800'`) now throw `URIError`.

## Earlier versions

See the [commit history](https://github.com/danakt/uuid-by-string/commits/master).

[4.1.0]: https://github.com/danakt/uuid-by-string/releases/tag/v4.1.0
[4.0.0]: https://github.com/danakt/uuid-by-string/releases/tag/v4.0.0
