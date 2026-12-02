import path from "path";
import tailwindcss from "@tailwindcss/vite";
import {defineConfig} from 'vite'
import {reactRouter} from "@react-router/dev/vite";
import svgr from 'vite-plugin-svgr';
import pkg from './package.json' with {type: 'json'};


// Workaround: with React Router in SPA mode (ssr: false), `vite build` finishes writing output but the process never exits, so force-exit shortly after.
function forceExitPlugin() {
    return {
        name: 'force-exit',
        closeBundle() {
            setTimeout(() => process.exit(0), 2000);
        }
    };
}

export default defineConfig({
    define: {
        __APP_VERSION__: JSON.stringify(pkg.version),
    },
    server: {
        port: 3000,
        host: true
    },
    plugins: [
        reactRouter(),
        tailwindcss(),
        svgr(),
        forceExitPlugin()
    ],
    resolve: {
        alias: {
            "@": path.resolve(import.meta.dirname, "./src"),
        }
    }
})
