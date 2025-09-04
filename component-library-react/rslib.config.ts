import { pluginReact } from '@rsbuild/plugin-react';
import { defineConfig } from '@rslib/core';

export default defineConfig({
  environments: {
    web: {
      source: {
        entry: {
          index: ['./src/components.ts'],
        },
      },
      output: {
        target: 'web',
      },
    },
    server: {
      source: {
        entry: {
          index: ['./src/components.server.ts'],
        },
      },
      output: {
        target: 'node',
      },
    }
  },
  lib: [
    {
      bundle: false,
      dts: true,
      format: 'esm',
    },
  ],
  plugins: [pluginReact()],
});
