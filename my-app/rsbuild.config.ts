import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { StencilSSRWebpackPlugin } from '@stencil/ssr/webpack';

export default defineConfig({
  environments: {
    csr: {
      output: {
        target: 'web',
        distPath: {
          root: 'dist/csr',
        },
        minify: false,
        
      },
      source: {
        entry: {
            index: './src/index.tsx',
        },
      },
    },
    ssr: {
      output: {
        target: 'node',
        distPath: {
          root: 'dist/ssr',
        },
        minify: false,
      },
      tools: {
        rspack: {
          name: 'server',
          target: 'async-node',
          externalsType: 'module',
          output: {
            filename: '[name].cjs',
          },
          resolve: {
            conditionNames: [
              'node',
              'import',
              'require',
              'default',
            ],
          },
          // plugins: [new StencilSSRWebpackPlugin({
          //   module: import('my-stencil'),
          //   from: 'my-stencil',
          //   hydrateModule: import('my-stencil/hydrate'),
          //   serializeShadowRoot: {
          //     // 'scoped': ['my-counter'],
          //     default: 'declarative-shadow-dom',
          //   },
          // })]
        },
      },
      source: {
        entry: {
            index: './src/App.tsx',
        },
      }
    }
  },
  plugins: [pluginReact()],
  html: {
    template: './src/index.html',
  },
  server: {
    open: 'http://localhost:3000',
    port: 3000
  }
});
