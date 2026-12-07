import { createWriteStream } from 'node:fs';
import { readdir, readFile, rename, rm } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';
import { pipeline } from 'node:stream/promises';
import JSZip from 'jszip';
import { build } from 'vite';

process.env.VITE_API_URL = '/api';
await build();

const zip = new JSZip();

async function addFiles(directory, prefix = '') {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    const archivePath = prefix + entry.name;
    if (entry.isDirectory()) {
      await addFiles(path, `${archivePath}/`);
    } else if (entry.isFile()) {
      zip.file(archivePath, await readFile(path));
    }
  }
}

await addFiles('dist');
const archive = 'undangan-hostinger.zip';
const temporaryArchive = `${archive}.tmp`;

try {
  await pipeline(
    zip.generateNodeStream({ compression: 'DEFLATE', streamFiles: true }),
    createWriteStream(temporaryArchive),
  );
  await rename(temporaryArchive, archive);
} finally {
  await rm(temporaryArchive, { force: true });
}

console.log(`Paket upload siap: ${archive}`);
