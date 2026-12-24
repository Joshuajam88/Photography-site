import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    base: process.env.GITHUB_ACTIONS === 'true' ? '/photographer-site/' : '/',
    server: {
        host: '0.0.0.0',
        port: 5100,
        strictPort: false
    },
    preview: {
        host: '0.0.0.0',
        port: 5100,
        strictPort: false
    },
    build: {
        chunkSizeWarningLimit: 1000
    }
})
