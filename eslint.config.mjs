import neostandard from 'neostandard'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'

// Formatting belongs to Prettier (noStyle: true); ESLint checks correctness only.
export default [
  ...tseslint.configs.recommended,

  ...neostandard({
    ts: true,
    noStyle: true,
    ignores: [
      'dist/**',
      'build/**',
      'coverage/**',
      'node_modules/**',
      'public/**',
      'test-results/**',
      'playwright-report/**',
      'src/routeTree.gen.ts',
      '.env*'
    ]
  }),

  {
    rules: {
      '@typescript-eslint/no-empty-object-type': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      // `void promise` marks a promise that is deliberately not awaited (navigate in an event handler).
      'no-void': ['error', { allowAsStatement: true }],
      '@typescript-eslint/no-non-null-assertion': 'warn'
    }
  },

  // The two classic hook rules. The React Compiler rules stay off until the compiler is on.
  {
    files: ['src/**/*.{ts,tsx}', 'tests/**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn'
    }
  }
]
