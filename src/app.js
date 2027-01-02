'use strict';

const path = require('path');
const fs = require('fs');

const params = process.argv;

try {
  const isSameFiles = path.resolve(params[2]) === path.resolve(params[3]);

  if (!isSameFiles) {
    fs.copyFileSync(params[2], params[3]);
  }
} catch (error) {
  // eslint-disable-next-line no-console
  console.error(error);
}
