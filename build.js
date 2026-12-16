// Copies the static site in site/ to dist/, which the Pages workflow publishes.
const fs = require('fs');
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('site', 'dist', { recursive: true });
console.log('Copied site/ to dist/');
