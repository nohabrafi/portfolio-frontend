import path from "path";
import tailwindcss from "@tailwindcss/vite";
import {defineConfig} from 'vite'
import {reactRouter} from "@react-router/dev/vite";
import svgr from 'vite-plugin-svgr';
import pkg from './package.json' with {type: 'json'};


// Explanation from Claude:
/* When ssr: false, React Router uses Vite's static build (vite build --mode spa) which generates a static index.html. After the build completes, the process doesn't self-terminate because an internal watcher or handle (likely a Vite plugin or the SPA renderer) keeps the Node.js event loop alive — it never calls process.exit().
With ssr: true, React Router runs a proper server build that exits cleanly after writing its output files, because that code path was designed with CLI termination in mind.

The closeBundle hook fires after Vite finishes writing all files — 2000ms gives it time to flush.
*/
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
            "@": path.resolve(__dirname, "./src"),
        }
    }
})
