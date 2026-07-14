import path from "path";
import tailwindcss from "@tailwindcss/vite";
import {defineConfig} from 'vite'
import {reactRouter} from "@react-router/dev/vite";
import svgr from 'vite-plugin-svgr';


// https://vite.dev/config/
export default defineConfig({
    server: {
        port: 3000,
        host: true
    },
    plugins: [
        reactRouter(),
        tailwindcss(),
        svgr()
    ],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        }
    }
})
