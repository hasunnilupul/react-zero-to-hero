import { readdirSync } from 'node:fs';
import tseslint from 'typescript-eslint';

const FEATURES_DIR = 'apps/web/src/features';
const features = readdirSync(new URL(FEATURES_DIR, import.meta.url));

const restrict = (...patterns) => ({
  'no-restricted-imports': ['error', { patterns }],
});

const noDeepImports = {
  regex: '^@/features/[^/]+/.+',
  message: "Import a feature through its index file, not from inside it.",
};

export default tseslint.config(
  { ignores: ['**/dist', '**/.turbo'] },
  tseslint.configs.recommended,

  // Rule 1: nobody reaches inside a feature.
  { files: ['apps/web/src/**/*.{ts,tsx}'], rules: restrict(noDeepImports) },

  // Rule 2: shared code knows nothing about features or the app.
  {
    files: ['apps/web/src/shared/**/*.{ts,tsx}'],
    rules: restrict({ regex: '^@/(features|app)', message: 'Shared code cannot depend on the app.' }),
  },

  // Rule 3: features do not import the app or each other.
  ...features.map((feature) => {
    const others = features.filter((name) => name !== feature).join('|');
    const message = `"${feature}" cannot import the app or other features. Connect them in src/app.`;
    return {
      files: [`${FEATURES_DIR}/${feature}/**/*.{ts,tsx}`],
      rules: restrict(
        { regex: '^@/(app|features)', message },
        { regex: `^(\\.\\./)+(${others})(/|$)`, message }, // no sneaking out with ../
      ),
    };
  }),
);
