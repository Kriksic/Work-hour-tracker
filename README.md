# Work Hours (Android app)

Your tracker packaged with Capacitor. It adds, compared to the web page: a real
interactive map (Leaflet + OpenStreetMap), a map picture saved with each day,
automatic city lookup, working GPS, and sharing the CSV.

## Option A: build the APK online (no installs)
1. Make a free GitHub account and create a new private repository.
2. Upload everything in this folder to it (drag the files in on the web page).
3. Create the file `.github/workflows/build.yml` (Add file > Create new file) and
   paste the contents of `build-apk.yml` into it. Commit.
4. Open the repo's **Actions** tab. The "Build APK" run takes about 5 minutes.
5. Open the finished run, download the `work-hours-apk` artifact (a zip), unzip it
   and copy `app-debug.apk` to your phone.
6. On the phone, open the APK and allow "install unknown apps" when asked.

## Option B: build on your computer
Needs Node 20+, JDK 21 and Android Studio (for the SDK).
```
npm install
npm run prep
npx cap add android
node scripts/patch-manifest.js
npx cap sync android
cd android && ./gradlew assembleDebug
```
APK: `android/app/build/outputs/apk/debug/app-debug.apk`
After editing `www/index.html`, run `npm run sync` and build again.

## Notes
- Data (hours, photos) lives only on the phone. Uninstalling deletes it, so use
  Export CSV > Share now and then as a backup of the hours.
- Maps, map pictures and city lookup need internet. OpenStreetMap tiles and the
  Nominatim city service are free for light personal use; keep the credit on the map.
- This is a debug build, fine for your own phone. It was not built or tested
  where it was written.
