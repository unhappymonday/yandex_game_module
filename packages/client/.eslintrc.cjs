const layer = (from, allow) => ({ from, allow })

module.exports = {
  plugins: ['boundaries'],
  settings: {
    'import/resolver': {
      typescript: { project: './tsconfig.json' },
    },
    'boundaries/elements': [
      { type: 'app', pattern: 'src/app' },
      { type: 'pages', pattern: 'src/pages/*' },
      { type: 'widgets', pattern: 'src/widgets/*' },
      { type: 'features', pattern: 'src/features/*' },
      { type: 'entities', pattern: 'src/entities/*' },
      { type: 'shared', pattern: 'src/shared' },
    ],
  },
  overrides: [
    {
      files: ['src/**/*.{ts,tsx}'],
      rules: {
        'boundaries/element-types': [
          'error',
          {
            default: 'disallow',
            rules: [
              layer('app', ['app', 'pages', 'widgets', 'features', 'entities', 'shared']),
              layer('pages', ['widgets', 'features', 'entities', 'shared']),
              layer('widgets', ['features', 'entities', 'shared']),
              layer('features', ['entities', 'shared']),
              layer('entities', ['shared']),
              layer('shared', ['shared']),
            ],
          },
        ],
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              '@/pages/*/*',
              '@/widgets/*/*',
              '@/features/*/*/**',
              '@/entities/*/*',
            ],
          },
        ],
      },
    },
    {
      files: ['src/shared/redux/schema.ts'],
      rules: {
        '@typescript-eslint/no-empty-interface': 'off',
      },
    },
  ],
}
