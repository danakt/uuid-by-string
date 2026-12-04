const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  {
    files: ['src/**/*.js'],
    ...js.configs.recommended,
    languageOptions: {
      ecmaVersion: 5,
      sourceType: 'commonjs',
      globals: {
        ...globals.browser,
        ...globals.node,
        // Typed arrays are not part of ES5, but are available everywhere the library runs
        Uint8Array: 'readonly',
        Int32Array: 'readonly',
        Uint32Array: 'readonly',
      },
    },
  },
];
