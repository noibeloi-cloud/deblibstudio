const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const appDir = path.join(root, 'app');
const source = path.join(root, 'index.html');
const destination = path.join(appDir, 'index.html');

fs.mkdirSync(appDir, { recursive: true });
let html = fs.readFileSync(source, 'utf8');

html = html.replace(
  /<\/head>/i,
  '  <meta name="theme-color" content="#0d2b1e">\n  <meta name="apple-mobile-web-app-capable" content="yes">\n  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n</head>'
);

fs.writeFileSync(destination, html);
fs.copyFileSync(
  path.join(root, 'manifest.json'),
  path.join(appDir, 'manifest.json')
);
fs.copyFileSync(
  path.join(root, 'icon.png'),
  path.join(appDir, 'icon.png')
);
console.log('Prepared app/index.html for Capacitor');
