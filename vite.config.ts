import { resolve } from 'path'
import { defineConfig } from "vite"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
    plugins: [
        tailwindcss()
    ],
    build: {
        rolldownOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                users: resolve(__dirname, 'users/index.html'),
            }
        }
    }
})