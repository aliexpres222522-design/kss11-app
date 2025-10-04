# KS11 Schedule — Expo project (Android + iOS)

This archive contains a ready-to-build Expo project. It replicates the structure/behavior of the website you provided.

## Quick steps to build

1. Install Node.js (LTS).
2. Extract the archive and open a terminal in the project folder.
3. Install tools:
   ```bash
   npm install -g expo-cli eas-cli
   ```
4. Install project deps:
   ```bash
   npm install
   ```
5. Login to Expo (create an account if you don't have one):
   ```bash
   eas login
   ```
6. Build Android:
   ```bash
   eas build --platform android --profile preview
   ```
   or production:
   ```bash
   eas build --platform android --profile production
   ```
7. Build iOS (requires an Apple Developer account for TestFlight/App Store):
   ```bash
   eas build --platform ios --profile preview
   ```

## Notes
- The app uses a hardcoded `SUBJECTS` array in `App.js`. Replace it with your real data or fetch from a JSON endpoint.
- For iOS distribution via TestFlight/App Store you need an Apple Developer account ($99/year).
- The built artifacts (apk / aab / ipa) will be available on expo.dev after the build finishes.

