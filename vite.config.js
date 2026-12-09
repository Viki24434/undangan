import process from 'node:process';
import { existsSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import invitationSharePlugin from './scripts/invitationSharePlugin.js';
import { ciptalaAssetOrigin, externalPublicAssets, publicAssetOrigin } from './scripts/publicAssetOrigin.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const hasLocalAssets = existsSync(new URL('./public/assets', import.meta.url));
  const assetOrigin = publicAssetOrigin(env.PUBLIC_ASSET_ORIGIN) || (hasLocalAssets ? '' : ciptalaAssetOrigin);
  const devAssetProxy = hasLocalAssets ? {} : Object.fromEntries(
    ['/assets', '/audio', '/downloads'].map((path) => [path, { target: assetOrigin, changeOrigin: true }]),
  );
  const allowedHosts = (env.DEV_ALLOWED_HOSTS || '')
    .split(',')
    .map((host) => host.trim())
    .filter(Boolean);
  return {
    plugins: [
      react(),
      ...(assetOrigin ? [externalPublicAssets(assetOrigin)] : []),
      invitationSharePlugin(
        env.BACKEND_URL || 'http://127.0.0.1/undangan-back/public',
      ),
    ],
    optimizeDeps: {
      include: ['exceljs'],
    },
    server: {
      port: 2125,
      strictPort: true,
      proxy: {
        ...devAssetProxy,
        '/api': {
          target: env.BACKEND_URL || 'http://127.0.0.1/undangan-back/public',
          changeOrigin: true,
        },
      },
      allowedHosts,
    },
    preview: {
      port: 4173,
      strictPort: true,
      allowedHosts,
      proxy: {
        '/api': {
          target: env.BACKEND_URL || 'http://127.0.0.1/undangan-back/public',
          changeOrigin: true,
        },
      },
    },
  };
});
