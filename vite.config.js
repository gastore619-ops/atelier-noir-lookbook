import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The app is served under /lookbook/ (the store proxies ga-store…vercel.app/lookbook to this deployment),
// so every asset URL in the build must carry that prefix.  Dev server: http://localhost:5173/lookbook/
export default defineConfig({ base: '/lookbook/', plugins: [react()] });
