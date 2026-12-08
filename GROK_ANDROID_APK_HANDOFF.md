# GROK HANDOFF — Finish Wonder Countdown Android APK

**Repository:** https://github.com/tuckerlowson-del/Wonder-Countdown  
**Target branch:** `main`  
**Goal:** Turn the existing Wonder Countdown / SA School Hub web app into a properly working Android APK, build it with GitHub Actions, fix every discovered source/build error, and provide the APK only after a verified successful build.

Grok: treat this file as the task brief. Do not stop after writing a workflow or after seeing a green-looking step. Inspect the whole repository, make the required code and build changes, run the checks, inspect failures, fix them, and repeat until the complete APK pipeline succeeds.

---

## 1. Non-negotiable requirements

1. Preserve the existing Wonder Countdown app and its features. Do not replace it with a blank WebView, sample page, demo screen, or newly invented simplified app.
2. Do not destroy, overwrite, or silently discard the original HTML, CSS, JavaScript, data, icons, or app functionality.
3. Do not claim the APK is ready unless the actual APK file was produced, exists, is non-empty, and passed the checks below.
4. Fix errors in the application source as well as errors in Gradle, Android configuration, and GitHub Actions.
5. Do not comment out failing tests, skip build steps, weaken validation, or use `continue-on-error` to make CI appear successful.
6. Do not commit passwords, signing keys, API tokens, or other secrets. A debug APK is sufficient for this task; no Play Store signing setup is requested.
7. Make changes directly in this repository on `main` (or use a clear working branch and merge through a PR if that is your normal workflow). Commit all required source/configuration changes.
8. Keep the workflow reproducible on a fresh GitHub-hosted Ubuntu runner. Do not rely on software that happens to be preinstalled on one runner image.

## 2. What is already in this repository

The current repository already contains a native Android WebView project. Do not assume this needs to be converted to Capacitor or rebuilt from scratch.

Important existing paths:

- `www/parts/` — intended source fragments for the web app.
- `android/app/build.gradle` — Android application module.
- `android/app/src/main/AndroidManifest.xml` — app manifest.
- `android/app/src/main/java/com/wondercountdown/app/MainActivity.java` — WebView host activity.
- `android/app/src/main/assets/index.html` — currently only a placeholder page; it must be replaced by the real complete app HTML during the build.
- `android/build.gradle` — Android Gradle Plugin is currently declared as `8.2.2`.
- `android/settings.gradle` — project/module configuration.
- `android/gradle/wrapper/gradle-wrapper.properties` — currently points to Gradle `8.5`.
- `.github/workflows/build-apk.yml` — current APK workflow.
- `README.md` — currently tells the user to download the `wonder-countdown-apk` Actions artifact.

The Android app module currently uses:
- Namespace/application ID: `com.wondercountdown.app`
- compileSdk: `34`
- minSdk: `24`
- targetSdk: `34`
- Java source/target compatibility: `17`
- Android Gradle Plugin: `8.2.2`

Keep these values unless a real compatibility reason requires a change. If changing them, explain why and keep all versions mutually compatible.

## 3. Important source-integrity problem — investigate before building

The latest repository tree currently shows only these web fragments:

- `www/parts/part00.txt`
- `www/parts/part04.txt`
- `www/parts/zpart0.txt`

The currently committed `part00.txt` contains the literal marker `PLACEHOLDER_TRUNCATED_FOR_TEST`. The current `part04.txt` starts partway through a JavaScript statement and appears to be a tail fragment. `zpart0.txt` is a very short string beginning `eNr...`, which resembles encoded/compressed data, not ordinary HTML. The present workflow blindly concatenates every `part*.txt` file, which would also append that encoded data to the HTML.

**Therefore, do not assume the current fragments form a complete valid website.** Before touching the app design:

1. Inspect every file in the repository, the recent commit history, all branches/tags, and any existing assets or prior source versions available in Git history.
2. Determine whether the intended original HTML was split into numbered chunks, compressed, or both. Establish the exact format and expected ordering from evidence.
3. Recover the complete original HTML/JS/CSS source if it exists in repository history or another committed source file.
4. If the complete source is genuinely missing, do not fabricate a fake replacement and call it the original app. Clearly identify the missing source and request the original HTML/source from the repository owner. You may still fix independent Android/CI configuration issues, but do not publish a placeholder APK as the finished app.
5. If the compressed fragment is real source data, decode it using the correct format only after identifying that format. Validate decompressed size and content. Never concatenate compressed bytes/text directly into HTML.
6. Build a deterministic web-asset assembly step. Prefer a single canonical source file or an explicit ordered manifest/list of chunks. Do not use a broad wildcard that accidentally includes compressed payloads, notes, or unrelated files.
7. Verify the final generated `www/index.html` is a complete HTML document with a valid doctype, html/head/body structure, closing tags, expected app title, and the actual app interface. Fail the workflow if it contains placeholder/truncation markers such as `PLACEHOLDER_TRUNCATED_FOR_TEST`, or if it is unexpectedly tiny.

The current README says the app works offline, but the first web fragment references Google Fonts and Tailwind from CDNs. Check all external dependencies. If offline operation is a promised feature, bundle required runtime assets locally where practical and ensure the core app still loads when the phone has no internet. If an external resource is intentionally optional, provide a graceful local fallback. Do not let a missing CDN resource blank the app.

## 4. Fix the current GitHub Actions failure first

The latest observed workflow run (8 December 2026) failed during the **Setup Android SDK** step, before the Gradle build even started.

The job log shows the setup action invoking:

```
sdkmanager tools
Warning: Failed to find package 'tools'
... sdkmanager ... exit code 1
```

This is the immediate CI blocker. The old standalone Android SDK `tools` package is not available from the current SDK repository. Fix the SDK setup rather than repeatedly rerunning the same broken step.

Use `android-actions/setup-android@v3` with an explicit supported package list, for example:

```yaml
- name: Set up Android SDK
  uses: android-actions/setup-android@v3
  with:
    packages: 'platform-tools, platforms;android-34, build-tools;34.0.0'
```

Check the action's current documented inputs and ensure the chosen SDK platform/build-tools versions match `compileSdk 34`. Do not ask sdkmanager to install the obsolete `tools` package. Accept SDK licences in a supported way. Print useful SDK environment/version diagnostics in CI.

## 5. Make Gradle reliable on a clean runner

The repository has `gradle-wrapper.properties` pointing to Gradle 8.5, but the current tracked tree does not show the normal wrapper launcher scripts and wrapper JAR. Inspect this carefully.

Requirements:

1. Ensure the Android project has a complete, valid Gradle Wrapper:
   - `android/gradlew`
   - `android/gradlew.bat`
   - `android/gradle/wrapper/gradle-wrapper.jar`
   - `android/gradle/wrapper/gradle-wrapper.properties`
2. Generate the wrapper correctly using a known Gradle installation, or otherwise install a pinned Gradle version explicitly in GitHub Actions. Do not assume `gradle` is preinstalled.
3. Keep the Gradle distribution and Android Gradle Plugin versions compatible. The existing AGP is `8.2.2` and wrapper distribution is `8.5`; verify this combination and preserve it if valid.
4. Use JDK 17 consistently because the current Android module targets Java 17 and AGP 8.2.2 requires a compatible JDK.
5. Run Gradle from the `android/` directory and use the wrapper, not an unpinned system Gradle.
6. Use a clean build, for example `./gradlew --no-daemon --stacktrace clean assembleDebug`.
7. Do not generate a different wrapper version on every workflow run.

## 6. Android app implementation and WebView checks

The existing `MainActivity.java` creates a WebView, enables JavaScript and DOM storage, and loads:

```
file:///android_asset/index.html
```

Keep the WebView approach unless repository evidence proves it cannot meet the app's needs. Make it production-quality for this app:

- Load the actual complete app page from the Android assets directory.
- Preserve JavaScript functionality, localStorage-based grades/tasks/notes/custom countdowns, theme switching, timers, and other existing app interactions.
- Confirm data remains after closing/reopening the app.
- Confirm the back button behaves sensibly and does not unexpectedly exit while the WebView can navigate back.
- Confirm forms and the on-screen keyboard work without hiding important controls.
- Handle orientation/screen-size changes without losing user data.
- Provide a sensible loading/error state if the local page cannot load; do not silently display a blank screen.
- Check WebView console errors during testing.
- Review file/content access and mixed-content settings. Enable only what the app actually needs. Avoid permissive settings that are unnecessary.
- The manifest currently declares INTERNET and VIBRATE permissions and enables cleartext traffic. Keep only necessary permissions. Disable cleartext traffic unless a documented feature truly requires HTTP.
- Add appropriate app name, launcher icon, theme, and status/navigation bar styling if the current resources are incomplete. Do not use a generic placeholder icon if a proper project icon already exists.
- Check Android 7+ compatibility (minSdk 24) and current Android WebView behaviour.
- Do not add unnecessary permissions or trackers.

## 7. Source-code quality and functional validation

Inspect the complete app source, not just the build files.

At minimum:
- Check HTML structure and malformed markup.
- Check every JavaScript block for syntax errors.
- Check all referenced images, stylesheets, scripts, fonts, and local files for missing paths.
- Check duplicate element IDs and event listeners attached to missing elements.
- Check localStorage parsing and recovery from missing/invalid saved data.
- Check date/time calculations, countdown rollover, and South African date/locale formatting.
- Check exam timetable and auto-mark logic, including boundary conditions.
- Check tasks, grades, notes, Pomodoro timer, custom countdowns, achievements, theme toggle, and sound effects.
- Check that user-entered text is safely rendered and cannot break the page.
- Check that the interface fits narrow phone screens and does not require horizontal scrolling.
- Check buttons and tabs for actual working behaviour, not just visual appearance.
- Check browser console output and resolve errors that affect functionality.
- Add or run appropriate automated checks. Use Node-based syntax checks where applicable, HTML validation, and any project tests that can run in CI.
- If a feature cannot be tested automatically, document the manual test needed. Do not claim it passed unless it was actually tested.

Do not redesign the app unnecessarily. Improve visual polish where needed: consistent spacing, readable typography, responsive cards, polished loading/empty states, accessible contrast, and touch-friendly controls. Preserve the existing visual identity and all features.

## 8. Required GitHub Actions workflow

Update `.github/workflows/build-apk.yml` so it performs the following in a clear, fail-fast sequence:

1. Trigger on pushes to `main`, pull requests targeting `main`, and manual `workflow_dispatch`.
2. Use `actions/checkout`.
3. Set up a pinned Node version only if needed for the source validation/assembly scripts.
4. Set up Temurin JDK 17.
5. Set up Android SDK with explicit supported packages; do not request the obsolete `tools` package.
6. Set up the pinned Gradle Wrapper/Gradle cache.
7. Reconstruct or copy the complete real web app into `www/index.html` using the validated deterministic assembly method.
8. Run web-source validation and fail on missing/placeholder/truncated source.
9. Copy the validated HTML and required local assets into `android/app/src/main/assets/`.
10. Run Gradle clean and assemble the debug APK using `./gradlew`.
11. Verify that the expected APK exists and has a non-zero size:
    `android/app/build/outputs/apk/debug/app-debug.apk`.
12. Verify the APK package/application ID is `com.wondercountdown.app` and that it is a valid APK archive. Use Android SDK tools such as `apkanalyzer` or `aapt` when available.
13. Upload the actual APK using `actions/upload-artifact@v4` with the artifact name:
    `wonder-countdown-apk`.
14. Set `if-no-files-found: error`. Never upload a placeholder file or an empty directory.
15. Keep logs useful: show source file size, APK file size, app ID, version name/code, and validation results.

Use least-privilege workflow permissions. A normal Actions artifact does not require a repository write token. Do not create a public GitHub Release or tag unless the owner specifically requests that later. The user expects to download the APK from the successful Actions run artifact, as described in the README.

## 9. Run the checks, fix errors, repeat

This is mandatory:

1. Review all source and configuration files before editing.
2. Make the fixes.
3. Run the available source checks.
4. Run the full Android debug build locally in the CI environment.
5. If any step fails, read the complete relevant error log, identify the root cause, fix the actual cause, and rerun.
6. Repeat until the entire workflow finishes with conclusion `success`.
7. Inspect the produced artifact and confirm it contains the APK, not an HTML file renamed to `.apk`.
8. If possible, install the APK on an Android emulator/device and launch it. If emulator testing is unavailable, say so explicitly and do not pretend it was done.
9. Check that the app opens to the real Wonder Countdown interface, not the current placeholder.
10. Confirm the core app interactions work and that no critical WebView/JavaScript errors remain.

A successful SDK setup step alone is not success. A successful Gradle compile alone is not success if the APK is missing, empty, invalid, or contains a placeholder page.

## 10. README and delivery

Update `README.md` so the instructions match the actual workflow and artifact location. Include:
- What the Android app contains.
- How to open Actions and find the latest successful **Build APK** run.
- How to download the `wonder-countdown-apk` artifact ZIP and extract/install the APK.
- The fact that this is a debug/test APK, not a Play Store-signed release.
- The verified local build command and APK output path.

When finished, provide a concise handoff in your final response/comment containing:
- What files were changed.
- What source/build errors were found and fixed.
- The exact Git commit SHA.
- The exact GitHub Actions run URL.
- The workflow conclusion.
- The artifact name and APK file size.
- Any tests that passed.
- Any tests that could not be run.

**Do not tell the user “APK ready” until the complete workflow succeeds and the artifact has been verified. If the original web source is missing, clearly stop at that blocker and ask for the missing original source rather than shipping a fake or blank APK.**

---

## Known official references

- Capacitor is not required for the existing native WebView project. If you nevertheless consider migrating, explain the concrete reason first and preserve the existing app features.
- Android SDK setup action: https://github.com/android-actions/setup-android
- Gradle setup action: https://github.com/gradle/actions
- Android Gradle build documentation: https://developer.android.com/build
