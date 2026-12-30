# Lectlive Score

Android football results, editorial insights and news starter built with HTML, CSS, JavaScript and Capacitor 7.

## Firebase push notifications

This project includes the Firebase Android configuration supplied for package `com.lectlive.score` and the Capacitor Push Notifications plugin.

- The app asks the user before requesting notification permission.
- After permission is granted, it registers with Firebase Cloud Messaging (FCM).
- The registration token is written to the Android app's debug console for testing; do not post it publicly.
- The GitHub Actions workflow copies `firebase/google-services.json` to `android/app/google-services.json` before syncing Capacitor.

The notification channel is connected, but automatic goal/news alerts are **not** generated yet. To send live alerts automatically, a trusted live-score/news data provider and a secure server-side sender are still needed. Never put Firebase service-account credentials in this repository or in the app.

## Build APK with GitHub Actions

1. Create a GitHub repository named `lectlive-score`.
2. Upload the contents of this project to the repository.
3. Commit to the `main` branch.
4. Open the repository's **Actions** tab and run **Build Lectlive Score Android APK** (or push a commit to `main`).
5. When the workflow finishes, download the `lectlive-score-debug-apk` artifact and extract `app-debug.apk`.

## Local development

Requires Node.js 20+, Java 21 and Android SDK tools.

```bash
npm install
npm run build
npx cap add android
cp firebase/google-services.json android/app/google-services.json
npx cap sync android
cd android
./gradlew assembleDebug
```

## Current limitations

- Match cards are sample data; no live-score provider is connected.
- Football news content is a placeholder; no publishing/admin service is connected.
- Firebase push registration is integrated, but automated alerts need a backend and a verified content/data source.
- AdMob is not configured yet; add the AdMob App ID and banner ad-unit ID before implementing ads.
- This workflow creates a **debug APK** for testing. A Play Store release needs a signed release build and protected signing credentials.

Never commit service-account private keys, payment secrets or signing keystores to GitHub.
