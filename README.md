uuid-by-string
[![NPM](https://img.shields.io/npm/v/uuid-by-string.svg?style=flat-square&maxAge=3600)](https://www.npmjs.com/package/uuid-by-string)
[![Downloads](https://img.shields.io/npm/dw/uuid-by-string.svg?style=flat-square&maxAge=3600)](https://www.npmjs.com/package/uuid-by-string)
=======================
Generates deterministic name-based UUIDs (versions 3 and 5) from strings. With a namespace, output is fully compliant with [RFC 9562](https://www.rfc-editor.org/rfc/rfc9562#section-5.3) (formerly RFC 4122). Without a namespace, see [Namespaces and RFC compliance](#namespaces-and-rfc-compliance).

## Installation

```bash
# via NPM
npm install uuid-by-string

# or Yarn
yarn add uuid-by-string
```

## Usage

The package has only one default exported method. Method receives any string and returns generated hash

```js
const getUuid = require('uuid-by-string');

const uuidHash = getUuid('Hello world!');
// d3486ae9-136e-5856-bc42-212385ea7970
```

The string `Hello world!` will always returns `d3486ae9-136e-5856-bc42-212385ea7970`.

You can specify the UUID version. Available versions are 3 and 5 according to [RFC 9562](https://www.rfc-editor.org/rfc/rfc9562#section-5.3). The version is responsible for the hashing algorithm: version 3 uses MD5, and version 5 uses SHA-1. SHA-1 used by default if version is not specified.

```js
const uuidV3Hash = getUuid('Hello world!', 3);
// 86fb269d-190d-3c85-b6e0-468ceca42a20

const uuidV5Hash = getUuid('Hello world!', 5);
// d3486ae9-136e-5856-bc42-212385ea7970
```

## Namespaces and RFC compliance

RFC 9562 (formerly RFC 4122) defines a name-based UUID as the hash of a **namespace UUID followed by the name**. Passing a namespace makes the output fully RFC-compliant and identical to other implementations (Python's `uuid.uuid5`, the `uuid` npm package, etc.). The standard namespaces are available as `getUuid.DNS`, `getUuid.URL`, `getUuid.OID` and `getUuid.X500`, and any other valid UUID can be used as a namespace too:

```js
getUuid('www.example.com', getUuid.DNS, 5);
// 2ed6657d-e927-568b-95e1-2665a8aea6a2
// same as Python's uuid.uuid5(uuid.NAMESPACE_DNS, 'www.example.com')
```

When the namespace is omitted, **only the name is hashed**. This is not described by the RFC, but it is the long-standing default of this library and is kept for backward compatibility. For version 3 it matches Java's `UUID.nameUUIDFromBytes(name.getBytes(StandardCharsets.UTF_8))`:

```js
getUuid('Hello world!', 3);
// 86fb269d-190d-3c85-b6e0-468ceca42a20
// same as Java's UUID.nameUUIDFromBytes
```

If you need RFC-compliant output but have no namespace of your own, use the nil UUID (`getUuid.NIL`). Note that this gives **different** results than omitting the namespace:

```js
getUuid('Hello world!', getUuid.NIL);
// ec74fa6c-5be6-5388-8cb3-d91001210130
```

## API

`getUuid(name [, version]);`

`getUuid(name [, namespace, version]);`

- `name` — hashing target
- `namespace` _Optional_ — namespace UUID, e.g. `getUuid.DNS`. Required for RFC-compliant output, see [Namespaces and RFC compliance](#namespaces-and-rfc-compliance)
- `version` _Optional_ — 3 or 5, version of UUID. Default is 5

Constants: `getUuid.NIL`, `getUuid.DNS`, `getUuid.URL`, `getUuid.OID`, `getUuid.X500`.

## License

[MIT licensed](LICENSE)
