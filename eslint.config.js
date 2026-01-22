// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
    overrides: [
      {
        files: ['app/**/*.{ts,tsx}'],
        rules: {
          // Expo Router uses file-based default exports — these look unused to static analyzers
          'import/no-unused-modules': 'off',
          '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
        },
      },
    ],
  },
]);
