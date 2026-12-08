# Wonder Countdown

South African School Hub 2026 — term countdown, exam timetable, grades, tasks, study timer, and more — as an Android app.

## Install the APK (debug build)

1. Open the **Actions** tab: https://github.com/tuckerlowson-del/Wonder-Countdown/actions
2. Open the latest successful **Build APK** run
3. Download the **wonder-countdown-apk** artifact (ZIP)
4. Unzip and install `app-debug.apk` on your phone
   (Allow install from unknown sources if prompted)

This is a **debug** APK for personal use, not a Play Store–signed release.

## Features
- Flip-clock countdown for the current term / year end
- Full exam timetable with auto-mark after 10:00
- Grades, tasks, notes, Pomodoro timer
- Sound effects + dark/light theme
- Core features work offline (localStorage)

## Local build
```bash
cd android
./gradlew clean assembleDebug
# Output: android/app/build/outputs/apk/debug/app-debug.apk
```

## Package
- Application ID: `com.wondercountdown.app`
- minSdk 24 / targetSdk 34
