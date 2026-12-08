import typescript from '@rollup/plugin-typescript';
import nodeResolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import serve from 'rollup-plugin-serve';
import json from '@rollup/plugin-json';
import image from '@rollup/plugin-image';
import del from 'rollup-plugin-delete';

const dev = process.env.ROLLUP_WATCH;

export default [
  {
    input: 'src/timotion-desk-card.ts',
    output: {
      dir: 'dist',
      format: 'es',
      entryFileNames: 'timotion-desk-card.js',
    },
    plugins: [
      del({ targets: 'dist/*' }),
      nodeResolve(),
      json(),
      image(),
      typescript({
        tsconfig: './tsconfig.json',
        exclude: ['tests/**'],
      }),
      terser({ format: { comments: false } }),
      dev &&
        serve({
          contentBase: ['./dist'],
          host: '0.0.0.0',
          port: 5000,
          allowCrossOrigin: true,
          headers: {
            'Access-Control-Allow-Origin': '*',
          },
        }),
    ],
  },
];
