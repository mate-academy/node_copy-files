'use strict';

const fsp = require('fs/promises');

async function copyFile(path, newFileName) {
  if (path === newFileName) {
    return;
  }
  await fsp.copyFile(path, newFileName);
}

module.exports = {
  copyFile,
};
