import { createConfig, patterns } from '@williamthorsen/eslint-config-typescript';
import { defineConfig } from 'eslint/config';

import baseConfig from '../../eslint.config.ts';

export default defineConfig(...baseConfig, {
  // The preset's type-aware rules abort the run on files without a TypeScript parser, such as JSON.
  files: patterns.codeFiles,
  extends: [await createConfig.react()],
});
