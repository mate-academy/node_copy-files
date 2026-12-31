'use strict';

const fs = require('fs/promises');
const path = require('path');

async function copy() {
  const files = process.argv.slice(2);

  if (files.length !== 2 || files.some((arg) => arg.startsWith('-'))) {
    console.error('Потрібно вказати два шляхи без прапорців');

    return;
  }

  const [src, dest] = files;
  const resolvedSrc = path.resolve(src);
  const resolvedDest = path.resolve(dest);

  if (resolvedSrc === resolvedDest) {
    return;
  }

  try {
    const srcStat = await fs.stat(resolvedSrc);

    if (!srcStat.isFile()) {
      console.error('Джерело має бути файлом');

      return;
    }

    try {
      const destStat = await fs.stat(resolvedDest);

      if (destStat.isDirectory()) {
        console.error('Призначення не може бути директорією');

        return;
      }
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
    }

    await fs.copyFile(resolvedSrc, resolvedDest);
  } catch (error) {
    console.error(error);
  }
}

copy();
