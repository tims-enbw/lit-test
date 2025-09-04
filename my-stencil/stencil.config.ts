import { Config } from '@stencil/core';
import { reactOutputTarget } from '@stencil/react-output-target';

export const config: Config = {
  namespace: 'my-stencil',
  outputTargets: [
    {
      type: 'dist',
      esmLoaderPath: '../loader',
    },
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'auto-define-custom-elements',
      externalRuntime: false,
    },
    {
      type: 'docs-readme',
    },
    {
      type: 'www',
      serviceWorker: null, // disable service workers
    },
    {
      type: 'dist-hydrate-script',
      dir: './hydrate',
    },
    reactOutputTarget({
      /**
       * tell Stencil where to generate the `components.ts` and `components.server.ts` files
       */
      outDir: '../component-library-react/src',
      /**
       * give Stencil the import name of the hydrate module
       */
      hydrateModule: 'my-stencil/hydrate',
      /**
       * tell the server component where it would import the client version of the components
       */
      clientModule: 'component-library-react',
    })
  ],
  testing: {
    browserHeadless: "shell",
  },
};
