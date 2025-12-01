// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      '**/node_modules/**',
      '**/*.config.js',
      '**/*.config.ts',
      '.expo/**',
      'web-build/**',
    ],
  },
  ...expoConfig,
]);
