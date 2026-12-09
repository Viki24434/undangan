import { cp, readFile, readdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const directories = new Set(['assets', 'audio', 'downloads']);
export const ciptalaAssetOrigin = 'https://assets.ciptala.com';

export function publicAssetOrigin(value) {
  if (!value) return '';
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('PUBLIC_ASSET_ORIGIN harus berupa origin HTTPS, misalnya https://assets.ciptala.com.');
  }
  return url.origin;
}

export function externalPublicAssets(origin) {
  let config;
  return {
    name: 'external-public-assets',
    apply: 'build',
    config: () => ({ build: { copyPublicDir: false } }),
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      const output = resolve(config.root, config.build.outDir);
      const entries = await readdir(config.publicDir);
      await Promise.all(
        entries.filter((name) => !directories.has(name) && name !== '.htaccess')
          .map((name) => cp(join(config.publicDir, name), join(output, name), { recursive: true })),
      );
      const apache = await readFile(join(config.publicDir, '.htaccess'), 'utf8');
      const redirect = [
        'RewriteEngine On',
        'RewriteCond %{REQUEST_FILENAME} !-f',
        `RewriteRule ^(?:assets|audio|downloads)/ ${origin}%{REQUEST_URI} [R=302,L,NE]`,
      ].join('\n');
      await writeFile(join(output, '.htaccess'), apache.replace('RewriteEngine On', redirect));
    },
  };
}
