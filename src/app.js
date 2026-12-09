/* eslint-disable no-console  */
'use strict';

const fs = require('fs');
const path = require('path');

function copyFile(source, destination) {
  if (path.resolve(source) === path.resolve(destination)) {
    return;
  }

  try {
    fs.copyFileSync(source, destination);
  } catch (error) {
    console.error(error.message);
  }
}

function main() {
  const args = process.argv.slice(2);

  if (args.length !== 2) {
    console.error('Usage: node app.js <source> <destination>');

    return;
  }

  const [source, destination] = args;

  copyFile(source, destination);
}

main();
