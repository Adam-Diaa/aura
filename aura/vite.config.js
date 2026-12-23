import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the built site work from any sub-address,
// such as https://username.github.io/aura/
export default defineConfig({ base: './', plugins: [react()] });
