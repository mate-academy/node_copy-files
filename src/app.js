'use strict';

const fs = require('fs');
const path = require('path');

function copyFile() {
  const args = process.argv.slice(2);

  if (args.length !== 2) {
    // eslint-disable-next-line no-console
    console.error('Usage: node app.js <source> <destination>');

    return;
  }

  const [sourcePath, destinationPath] = args;
  const absoluteSource = path.resolve(sourcePath);
  const absoluteDestination = path.resolve(destinationPath);

  if (absoluteSource === absoluteDestination) {
    return;
  }

  try {
    fs.copyFileSync(absoluteSource, absoluteDestination);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error copying file:', error.message);
  }
}

copyFile();
