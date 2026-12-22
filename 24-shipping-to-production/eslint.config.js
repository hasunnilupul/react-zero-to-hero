import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist'] },
  tseslint.configs.recommended,
  { rules: { 'no-console': ['error', { allow: ['error', 'info'] }] } },
  { files: ['scripts/**'], rules: { 'no-console': 'off' } },
);
