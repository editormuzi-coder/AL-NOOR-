import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'icon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'assets/images/*.jpg',
          'audio/adhan.mp3',
          'fonts/*.woff2',
          'fonts/*.ttf',
        ],
        manifest: {
          id: '/',
          name: 'Al-Noor: Quran, Hadith & Prayer Times',
          short_name: 'Al-Noor',
          description:
            'Complete offline-first Islamic app: 114 Surahs with Urdu & English translation, 9 complete Hadith collections, Duas, Fiqh, Seerah, Prayer Times, Qibla, Zakat, Inheritance & Tasbeeh.',
          theme_color: '#081715',
          background_color: '#081715',
          display: 'standalone',
          orientation: 'portrait',
          scope: '/',
          start_url: '/',
          lang: 'ur',
          categories: ['books', 'education', 'lifestyle'],
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,jpg,svg,woff,woff2,ttf,json,mp3,ogg,wav}'],
          globIgnores: [
            'data/hadith/**',
            'data/tafsir/**',
            '**/*.wasm',
            '**/*.onnx',
            '**/remixicon*.{svg,ttf,eot}',
          ],
          maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api\//],
          cleanupOutdatedCaches: true,
          runtimeCaching: [
            {
              urlPattern: /\/data\/tafsir\/.*\.json$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'alnoor-tafsir-data-v1',
                expiration: {maxEntries: 150, maxAgeSeconds: 60 * 60 * 24 * 365},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/(huggingface\.co|cdn-lfs[^/]*\.hf\.co|cas-bridge\.xethub\.hf\.co)\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'alnoor-hf-models-v1',
                expiration: {maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 365},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/cdn\.jsdelivr\.net\/npm\/(onnxruntime-web|@huggingface\/transformers)@.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'alnoor-onnx-wasm-v1',
                expiration: {maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /\/data\/hadith\/(?:catalog\.json|[^/]+\/meta\.json)$/i,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'alnoor-hadith-meta-v2',
                networkTimeoutSeconds: 3,
                expiration: {maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 30},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /\/data\/hadith\/[^/]+\/chunk-\d+\.json$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'alnoor-hadith-chunks-v2',
                expiration: {maxEntries: 250, maxAgeSeconds: 60 * 60 * 24 * 365},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'google-fonts-stylesheets',
                expiration: {maxEntries: 16, maxAgeSeconds: 60 * 60 * 24 * 30},
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-webfonts',
                expiration: {maxEntries: 64, maxAgeSeconds: 60 * 60 * 24 * 365},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/api\.alquran\.cloud\/v1\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'alnoor-quran-api-v1',
                expiration: {maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 365},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/cdn\.islamic\.network\/quran\/audio\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'alnoor-audio-v1',
                expiration: {maxEntries: 500, maxAgeSeconds: 60 * 60 * 24 * 180},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/api\.aladhan\.com\/v1\/.*/i,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'alnoor-prayer-api-v1',
                networkTimeoutSeconds: 4,
                expiration: {maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 7},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return;
            if (
              id.includes('/react/') ||
              id.includes('/react-dom/') ||
              id.includes('/react-router')
            ) {
              return 'vendor-react';
            }
            if (id.includes('/adhan/') || id.includes('/geomagnetism/')) {
              return 'vendor-astro';
            }
            if (id.includes('/motion/') || id.includes('/lucide-react/')) {
              return 'vendor-ui';
            }
          },
        },
      },
    },
    worker: {
      format: 'es' as const,
    },
    server: {
      hmr: false,
      ws: false as const,
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
