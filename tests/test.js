const generateUuid = require('..');
const {
  uint8ToHex,
  stringToCharBuffer,
  hashToUuid,
  uint8ArrayToHex,
  validateUuid,
  parseUuid,
} = require('../src/lib');
const md5 = require('../src/md5');
const sha1 = require('../src/sha1');
const { longText } = require('./__mock__/longText');

const stringSamples = [
  '',
  'Hello world!',
  'Lorem ipsum',
  'ヒューマニズムは、イデオロギー的ヒューマニズムを発見します。多くの国では、フランスの最も例示的な例その中で、個人崇拝は政治文化の英米の種類を証明しています。社会経済発展は、伝統的な概念によると、国民投票を決定します。特に政治的不安定の状態でパワーのメカニズム、不均一。それは逆説的に見えるかもしれませんように政治的な紛争管理は、一意の機能キリスト教民主主義ナショナリズムです。近代化の概念は、マルクス主義を証明しています。',
  longText,
];

describe('unit', () => {
  test('should convert byte number to hex representation', () => {
    const hex = [
      [255, 'ff'],
      [0, '00'],
      [8, '08'],
      [11, '0b'],
      [111, '6f'],
    ];

    for (const item of hex) {
      expect(uint8ToHex(item[0])).toBe(item[1]);
    }
  });

  test('should convert byte array to hex string', () => {
    for (let i = 0; i < stringSamples.length; i++) {
      const arr = new Uint8Array([212, 29, 140, 217, 143, 0, 178, 4, 233, 128, 9, 152, 236, 248, 66, 126]);
      const hex = Buffer.from(arr).toString('hex');
      expect(uint8ArrayToHex(arr)).toBe(hex);
    }
  });

  test('should convert string to char buffer', () => {
    for (let i = 0; i < stringSamples.length; i++) {
      expect(stringToCharBuffer(stringSamples[i])).toMatchSnapshot();
    }
  });

  test('should generate valid md5 hash', () => {
    for (let i = 0; i < stringSamples.length; i++) {
      expect(md5(stringToCharBuffer(stringSamples[i]))).toMatchSnapshot();
    }
  });

  test('should generate valid sha-1 hash', () => {
    for (let i = 0; i < stringSamples.length; i++) {
      expect(sha1(stringToCharBuffer(stringSamples[i]))).toMatchSnapshot();
    }
  });

  test('should convert hash to uuid v3', () => {
    const arr = new Uint8Array([212, 29, 140, 217, 143, 0, 178, 4, 233, 128, 9, 152, 236, 248, 66, 126]);

    const uuid = hashToUuid(arr, 3);
    expect(uuid).toMatchSnapshot();
  });

  test('should convert hash to uuid v5', () => {
    const arr = new Uint8Array([212, 29, 140, 217, 143, 0, 178, 4, 233, 128, 9, 152, 236, 248, 66, 126]);

    const uuid = hashToUuid(arr, 5);
    expect(uuid).toMatchSnapshot();
  });

  test('should validate uuid', () => {
    expect(validateUuid('d3486ae9-136e-5856-bc42-212385ea7970')).toBe(true);
  });

  test('should invalidate uuid', () => {
    expect(validateUuid('Lorem ipsum')).toBe(false);
  });

  test('should parse uuid', () => {
    expect(parseUuid('d3486ae9-136e-5856-bc42-212385ea7970')).toMatchSnapshot();
  });

  test('should throw error while parsing uuid', () => {
    expect(() => parseUuid('Lorem ipsum')).toThrow();
  });
});

describe('integration', () => {
  test('Hello world!', () => {
    expect(generateUuid('Hello world!')).toBe('d3486ae9-136e-5856-bc42-212385ea7970');
  });

  test('should throw error because of the wrong value', () => {
    expect(() => generateUuid()).toThrow();
  });

  test('should throw error because of the wrong version', () => {
    expect(() => generateUuid('Hello', 1)).toThrow();
    expect(() => generateUuid('Hello', 'd3486ae9-136e-5856-bc42-212385ea7970', 1)).toThrow();
  });

  test('should generate uuid v3 from string', () => {
    for (let i = 0; i < stringSamples.length; i++) {
      const uuid = generateUuid(stringSamples[i], 3);

      expect(uuid).toMatchSnapshot();
    }
  });

  test('should generate uuid v3 from string with namespace', () => {
    for (let i = 0; i < stringSamples.length; i++) {
      const uuid = generateUuid(stringSamples[i], 'd3486ae9-136e-5856-bc42-212385ea7970', 3);

      expect(uuid).toMatchSnapshot();
    }
  });

  test('should generate uuid v5 from string', () => {
    for (let i = 0; i < stringSamples.length; i++) {
      const uuid = generateUuid(stringSamples[i]);

      expect(uuid).toMatchSnapshot();
    }
  });

  test('should generate uuid v5 from string with namespace', () => {
    for (let i = 0; i < stringSamples.length; i++) {
      const uuid = generateUuid(stringSamples[i], 'd3486ae9-136e-5856-bc42-212385ea7970', 5);

      expect(uuid).toMatchSnapshot();
    }
  });

  test('should generate platform compatible uuid', () => {
    expect(generateUuid('9239107d-259f-4cf8-b62d-0964b680ab08', 3)).toBe('12f01aa4-5090-3f83-b823-7e7cb43246e7');
  });
});

describe('namespaces', () => {
  // Reference values: RFC 9562 and Python's `uuid` module
  test('should export standard namespace constants', () => {
    expect(generateUuid.NIL).toBe('00000000-0000-0000-0000-000000000000');
    expect(generateUuid.DNS).toBe('6ba7b810-9dad-11d1-80b4-00c04fd430c8');
    expect(generateUuid.URL).toBe('6ba7b811-9dad-11d1-80b4-00c04fd430c8');
    expect(generateUuid.OID).toBe('6ba7b812-9dad-11d1-80b4-00c04fd430c8');
    expect(generateUuid.X500).toBe('6ba7b814-9dad-11d1-80b4-00c04fd430c8');
  });

  test('should generate RFC-compliant uuid v3 with DNS namespace', () => {
    expect(generateUuid('www.example.com', generateUuid.DNS, 3)).toBe('5df41881-3aed-3515-88a7-2f4a814cf09e');
  });

  test('should generate RFC-compliant uuid v5 with DNS namespace', () => {
    expect(generateUuid('www.example.com', generateUuid.DNS, 5)).toBe('2ed6657d-e927-568b-95e1-2665a8aea6a2');
  });

  test('should generate RFC-compliant uuid with NIL namespace', () => {
    expect(generateUuid('Hello world!', generateUuid.NIL, 3)).toBe('f7c44786-7e81-386b-a7a5-95ef58bcb389');
    expect(generateUuid('Hello world!', generateUuid.NIL, 5)).toBe('ec74fa6c-5be6-5388-8cb3-d91001210130');
  });

  test('should differ between NIL namespace and no namespace', () => {
    expect(generateUuid('Hello world!', generateUuid.NIL)).not.toBe(generateUuid('Hello world!'));
  });
});

describe('long input', () => {
  test('should handle 100k chars', () => {
    expect(generateUuid(longText)).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });
});
