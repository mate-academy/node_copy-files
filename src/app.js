'use strict';

const fs = require('fs/promises');
const path = require('path');

async function copy() {
  const files = process.argv.slice(2);

  if (files.length !== 2 || files.some((arg) => arg.startsWith('-'))) {
    // eslint-disable-next-line no-console
    console.error('Expected exactly two file paths without flags');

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
      // eslint-disable-next-line no-console
      console.error('Source must be a file');

      return;
    }

    try {
      const destStat = await fs.stat(resolvedDest);

      if (destStat.isDirectory()) {
        // eslint-disable-next-line no-console
        console.error('Destination cannot be a directory');

        return;
      }
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
    }

    await fs.copyFile(resolvedSrc, resolvedDest);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
  }
}

copy();
