# Swaadfolio Android preview

Swaadfolio Music Preview (0.4.2) supports Android 8.0+ with an up-to-date Android System WebView. The debug package `com.dapperdude404.swaadfolio.previewmusic` installs alongside earlier Swaadfolio APKs. Open the earlier app for saved recipes you created there. This preview starts with its own cookbook storage.

The app bundles the website's `dist/` recipe book. Hinglish is the default, with descriptions, ingredient lists, methods, kitchen notes and Beginner cooking mode for all 116 dishes. Use the language controls at the top of the cookbook, beside the method or in Beginner mode. English is fully available. The French and Spanish starter packs translate navigation and cooking controls while showing recipes in English.

The APK uses AndroidX WebViewAssetLoader at a fixed HTTPS app origin, DOM storage, Android Back navigation, system-bar insets and the system image picker. There is no JavaScript/native bridge. It requests no network, camera or broad storage permission. External HTTPS credits open in the device browser. Photos are restricted to JPG, PNG and WebP; the web app validates size and decodes them before storing.

## Build

Install JDK 17+, Android SDK platform 35 and build-tools 35.0.0. Set `ANDROID_HOME`, then:

```sh
npm ci --ignore-scripts
npm test
cd android
./gradlew assembleDebug testDebugUnitTest lintDebug
```

Output is `app/build/outputs/apk/debug/app-debug.apk`. An update to this preview needs the same debug signing key. Keep personal recipes in the app where you created them. Production builds use the application ID `com.dapperdude404.swaadfolio` and need a release key.

## Storage and updates

Personal recipes, photos, bookmarks and language choice live in app-local WebView storage. They do not import from the website or sync between devices. Uninstalling or clearing app data can erase them; Android backup is disabled. Cooking steps and ingredient checks are session state, preserved across orientation changes but not process death. Restoring after process death opens the last recipe route.

Catalogue updates require rebuilding and installing a compatible signed APK. The bundle is designed to load without a network, but device-level offline operation and the image-picker flow must be tested before claiming full offline support.

## Acceptance checks on a device

- Play and pause the full Swaadfolio track from the cookbook. Open a recipe and change language while playing to check that the player stays available.
- Browse Drinks and toggle Vegetarian only.
- Launch, search `pyaaz`, filter courses and open several recipes. Verify that dish thumbnails and selected ingredient photos render.
- Choose Hinglish, restart, and verify language persistence. Check French/Spanish coverage notices.
- Start Besan Chilla, choose 1–6 portions, and verify water in ingredients and method agrees; navigate to both end steps and back.
- Check ingredients, rotate the phone, and ensure the cooking step and checks remain.
- Save a favourite and create/edit/delete a personal recipe; choose a small JPEG/PNG/WebP, cancel the picker, and reject oversized or invalid files.
- Relaunch and check saved data; test Android Back, keyboard insets and TalkBack.
- In airplane mode, repeat recipe browsing and check photos. Network-isolated Android runtime verification has not yet been performed.

Implementation reference: https://developer.android.com/develop/ui/views/layout/webapps/load-local-content
