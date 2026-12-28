import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,svg,png}'],
        // Only needed to transcribe audio, so it is fetched on first use, then kept.
        globIgnores: ['**/transcriptionWorker-*.js'],
        runtimeCaching: [
          {
            urlPattern: /\/(models\/.+|assets\/(transcriptionWorker|tfjs-backend-wasm)[^/]*\.(js|wasm))$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'transcription-cache',
              expiration: { maxEntries: 12 },
              cacheableResponse: { statuses: [200] }
            }
          },
          {
            // Every host in services/sampleSources.ts, so a sample is cached whichever server it came from.
            urlPattern: /^https:\/\/(gleitz\.github\.io|tonejs\.github\.io|raw\.githubusercontent\.com|fastly\.jsdelivr\.net|gcore\.jsdelivr\.net)\/.*\.mp3$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'audio-samples-cache',
              expiration: {
                maxEntries: 1000,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          }
        ]
      },
      manifest: {
        name: 'KeyPiano',
        short_name: 'KeyPiano',
        description: 'Turn your Computer Keyboard into a professional Piano',
        theme_color: '#18181b',
        background_color: '#18181b',
        display: 'standalone',
        start_url: './',
        scope: './',
        icons: [
          {
            src: 'favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any'
          },
          {
            src: 'icon-maskable.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'maskable'
          }
        ]
      }
    })
  ],
  // CRITICAL: This ensures assets load correctly when hosted in a subfolder
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  }
})
