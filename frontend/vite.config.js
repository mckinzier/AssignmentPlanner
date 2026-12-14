import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  preview: {
    host: '0.0.0.0',
    port: 8080,
    allowedHosts: [
      'assignment-planner-frontend-362039929257.us-central1.run.app'
    ]
  }
})