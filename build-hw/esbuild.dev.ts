import esbuild from 'esbuild';
import path from 'path';

esbuild
    .build({
        entryPoints: [
            path.resolve(process.cwd(), 'app', 'index.ts'),
        ],
        bundle: true,
        treeShaking: false,
        outdir: 'dist/app',
        jsx: 'automatic',
        minify: false,
        sourcemap: false,
        format: 'esm',
        splitting: false,
        external: ['react', 'react-dom', 'react-router', 'lodash'],
    })
    .then(console.log)
    .catch(console.error);

esbuild
    .build({
        entryPoints: [
            path.resolve(process.cwd(), 'lib', 'index.ts'),
            path.resolve(process.cwd(), 'lib', 'math.ts'),
            path.resolve(process.cwd(), 'lib', 'string.ts'),
        ],
        bundle: true,
        treeShaking: false,
        outdir: 'dist/esm',
        jsx: 'automatic',
        minify: false,
        sourcemap: false,
        format: 'esm',
        splitting: false,
        external: ['react', 'react-dom', 'react-router', 'lodash'],
    })
    .then(console.log)
    .catch(console.error);

esbuild
    .build({
        entryPoints: [
            path.resolve(process.cwd(), 'lib', 'index.ts'),
            path.resolve(process.cwd(), 'lib', 'math.ts'),
            path.resolve(process.cwd(), 'lib', 'string.ts'),
        ],
        bundle: true,
        treeShaking: false,
        outdir: 'dist/cjs',
        jsx: 'automatic',
        minify: false,
        sourcemap: false,
        format: 'cjs',
        external: ['react', 'react-dom', 'react-router', 'lodash'],
    })
    .then(console.log)
    .catch(console.error);