import { defineConfig, type PluginOption } from "vite";
import preact from "@preact/preset-vite";
import { visualizer } from "rollup-plugin-visualizer";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        preact(),
        visualizer({
            filename: "stats.html",
            template: "treemap",
            open: true,
            gzipSize: true,
            brotliSize: true
        }) as PluginOption
    ],
    resolve: {
        alias: {
            react: "preact/compat",
            "react-dom": "preact/compat",
            "react-dom/test-utils": "preact/test-utils",
            "react/jsx-runtime": "preact/jsx-runtime"
        }
    }
});
