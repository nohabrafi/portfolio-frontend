import path from "path";
import tailwindcss from "@tailwindcss/vite";
import {defineConfig} from 'vite'
import {reactRouter} from "@react-router/dev/vite";


// https://vite.dev/config/
export default defineConfig({
    server: {
        port: 3000
    },
    plugins: [
        reactRouter(),
        tailwindcss()
    ],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        }
    }
})
