// Copies Leaflet (map library) from node_modules into www/lib so the app bundles it.
const fs = require('fs'), path = require('path');
const src = path.join('node_modules', 'leaflet', 'dist'), dst = path.join('www', 'lib');
fs.mkdirSync(path.join(dst, 'images'), { recursive: true });
['leaflet.js', 'leaflet.css'].forEach(f => fs.copyFileSync(path.join(src, f), path.join(dst, f)));
fs.readdirSync(path.join(src, 'images')).forEach(f =>
  fs.copyFileSync(path.join(src, 'images', f), path.join(dst, 'images', f)));
console.log('Leaflet copied to www/lib');
