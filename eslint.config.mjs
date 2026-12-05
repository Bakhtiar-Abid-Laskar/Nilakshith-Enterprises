import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    'legacy/**',
    'docs-understanding/**',
    '.next/**',
    'src/components/footer/refrens-banner.html',
  ]),
]);
