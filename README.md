# rn-playground

A minimal React Native "Hello, world" app built with [Expo](https://expo.dev) and TypeScript. It has no server side.

## Requirements

- [Node.js](https://nodejs.org) 22.13 or newer (24 LTS recommended). Check with `node -v`
- The **Expo Go** app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)), or a simulator or emulator, listed below

## Run it

```bash
npm install
```

```bash
npm start
```

This starts the dev server and prints a QR code.

- **Physical phone (easiest):** scan the QR code. On iOS use the Camera app; on Android use Expo Go. The phone and computer must be on the same Wi-Fi network. If they aren't, run `npx expo start --tunnel`.
- **Android emulator:** install [Android Studio](https://developer.android.com/studio), start an emulator, then press `a` in the terminal (or run `npm run android`).
- **iOS simulator (macOS only):** install Xcode, then press `i` in the terminal (or run `npm run ios`).
- **Web browser:** press `w`. This needs `npx expo install react-dom react-native-web` first.

Edit `App.tsx`, save, and the app reloads instantly.

## Useful commands

```bash
npx tsc --noEmit         # type-check
npx expo-doctor          # check dependencies and config
npx expo install <pkg>   # add a package at an SDK-compatible version
```
