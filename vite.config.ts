import { readdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import adonisjs from '@adonisjs/vite/client'
import tailwindcss from '@tailwindcss/vite'

const pages = readdirSync('resources/css/pages').map((file) => `resources/css/pages/${file}`)

export default defineConfig({
  plugins: [
    tailwindcss(),
    adonisjs({
      entryPoints: [
        'resources/css/site.css',
        'resources/js/site.js',
        'resources/js/icons.js',
        'resources/js/editor.js',
        'resources/js/qrcode.js',
        ...pages,
      ],
      reload: ['resources/views/**/*.edge', 'public/js/**/*.js'],
    }),
  ],
  server: {
    watch: {
      ignored: ['**/storage/**', '**/tmp/**'],
    },
  },
})
