import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

import { fileURLToPath } from 'node:url'

export default defineConfig({
	base: '/anniversaires/',
	resolve: {
		alias: [
			{ find: /^src\//, replacement: fileURLToPath(new URL('./src/', import.meta.url)) },
		],
	},
	plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['apple-touch-icon.png'],
      manifest: {
        name: 'Anniversaires', short_name: 'Anniv', lang: 'fr',
        theme_color: '#B8501A', background_color: '#FBF3E8', display: 'standalone',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
    }),
  ],
})
