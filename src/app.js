'use strict';

const { copyFile } = require('./modules/copyFile.js');

async function main() {
  const [, , path, newFileName] = process.argv;

  await copyFile(path, newFileName);
}

main().catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error);
});

module.exports = {
  main,
};
