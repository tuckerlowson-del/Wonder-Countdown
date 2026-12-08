# Upload the web app (one-time)

The Android project and APK build workflow are ready. You still need to add the HTML file:

## Option A — GitHub website (easiest)
1. Open https://github.com/tuckerlowson-del/Wonder-Countdown
2. Click **Add file** → **Upload files**
3. Create folder path by uploading as: `www/index.html`
   - Drag your `school-countdown.html` file
   - Before committing, rename it to `index.html` and set path to `www/index.html`
4. Commit to **main**
5. Go to the **Actions** tab → open **Build APK** → wait for it to finish
6. Download the **wonder-countdown-apk** artifact and install on your phone

## Option B — from a computer with git
```bash
git clone https://github.com/tuckerlowson-del/Wonder-Countdown.git
cd Wonder-Countdown
mkdir -p www
cp /path/to/school-countdown.html www/index.html
git add www/index.html
git commit -m "Add Wonder Countdown web app"
git push
```

Then open **Actions** and download the APK artifact.
