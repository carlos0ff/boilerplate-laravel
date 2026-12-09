import { defineConfig } from "vite";

import laravel from "laravel-vite-plugin";
import vue from "@vitejs/plugin-vue";

import tailwindcss from "@tailwindcss/vite";
import { wayfinder } from "@laravel/vite-plugin-wayfinder";

export default defineConfig({
    plugins: [
        laravel({
            input: ["resources/css/app.css", "resources/js/app.ts"],
            refresh: true,
        }),
        vue({
            template: {
                transformAssetUrls: {
                    base: null,
                    includeAbsolute: false,
                },
            },
        }),
        wayfinder({
            path: "resources/js/wayfinder",
            formVariants: false,
        }),
        tailwindcss(),
    ],
    resolve: {
        alias: {
            "@": "/resources/ts",
        },
    },
    server: {
        hmr: {
            host: "localhost",
        },
    },
});
