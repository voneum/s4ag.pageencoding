/// <reference types="vitest" />
/// <reference types="vite/client" />

import { defineConfig } from 'vite';

    export default defineConfig({
        test: {
            environment: 'jsdom',
            globals: false,
            setupFiles: ['node_modules/@testing-library/jest-dom/vitest'],
            // if you have few tests, try commenting this
            // out to improve performance:
            isolate: false,
        },
        server: {
            port: 3109,
        },
        build: {
            lib: {
            entry: "src/main.ts",  // your entry file
            name: "PageEncodingApp", // global name
            formats: ["iife"],      // build as IIFE
            fileName: () => `app.js`,
            },
        },
        // build: {
        //     target: 'esnext',
        // },
        resolve: {
            conditions: ['development', 'browser'],
        },
    });