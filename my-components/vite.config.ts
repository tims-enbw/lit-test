import path from 'path';
import tsconfigPaths from 'vite-tsconfig-paths';
import dts from 'vite-plugin-dts';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
    root: __dirname,
    plugins: [
        tsconfigPaths(),
        dts({
            entryRoot: 'src',
            tsconfigPath: path.join(__dirname, 'tsconfig.json'),
            exclude: ['node_modules'],
            insertTypesEntry: true,
        }),
    ],
    build: {
        reportCompressedSize: true,
        emptyOutDir: true,
        sourcemap: true,
        minify: false,
        lib: {
            entry: path.resolve(__dirname, 'src/index.ts'),
            fileName: (format) => `index.${format}.js`,
            formats: ['es'],
        },
        rollupOptions: {
            external: ['lit'],
        },
    },
});
