import js from '@eslint/js';
import globals from 'globals';
export default [
  { ignores: ['node_modules/**'] },
  { files: ["assets/**/*.{js,mjs}", "tests/**/*.js"], languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: { ...globals.node, ...globals.browser } }, rules: { ...js.configs.recommended.rules, 'no-unused-vars': ['warn', { argsIgnorePattern: '^_', caughtErrors: 'none' }], 'no-eval': 'error', 'no-implied-eval': 'error' } }
];
