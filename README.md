# Wonder Countdown

South African School Hub 2026 — term countdown, exam timetable, grades, tasks, study timer, and more — as an Android app.

## Install the APK (direct download, no zip)

1. Open **Releases**: https://github.com/tuckerlowson-del/Wonder-Countdown/releases
2. Download **Wonder-Countdown.apk** (plain file, not a zip)
3. Install on your phone (Allow install from unknown sources if prompted)

This is a **debug** APK for personal use, not a Play Store–signed release.

### Alternative (Actions artifact — this one is a zip)
1. Open the **Actions** tab: https://github.com/tuckerlowson-del/Wonder-Countdown/actions
2. Open the latest successful **Build APK** run
3. Download the **wonder-countdown-apk** artifact (GitHub always wraps artifacts in a ZIP)

## Features
- Flip-clock style countdown for the current term / year end
- Full exam timetable with auto-mark after 10:00
- Grades, tasks, notes, Pomodoro timer
- Sound effects + dark/light theme
- Expansion pack: Hub / Tools / Focus / Me (XP, challenges, calculator, flashcards, breathing, backup, …)
- Core features work offline (localStorage)

## Local build
```bash
cd android
./gradlew clean assembleDebug
# Output: android/app/build/outputs/apk/debug/app-debug.apk
```

## Package
- Application ID: `com.wondercountdown.app`
