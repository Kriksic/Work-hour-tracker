// Adds the Android permissions the app needs (run after "npx cap add android").
const fs = require('fs');
const p = 'android/app/src/main/AndroidManifest.xml';
let x = fs.readFileSync(p, 'utf8');
let add = '';
['android.permission.INTERNET', 'android.permission.ACCESS_COARSE_LOCATION',
 'android.permission.ACCESS_FINE_LOCATION', 'android.permission.CAMERA'].forEach(n => {
  if (!x.includes(n)) add += '    <uses-permission android:name="' + n + '" />\n';
});
if (!x.includes('android.hardware.camera'))
  add += '    <uses-feature android:name="android.hardware.camera" android:required="false" />\n';
if (add) x = x.replace('</manifest>', add + '</manifest>');
fs.writeFileSync(p, x);
console.log('Manifest patched');
