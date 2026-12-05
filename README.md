# playground

A small joke app that answers one question: is Dashenka my little bun? Seven swipeable slides styled like a scrapbook: photos cut out as postage stamps, handwritten captions, hand-drawn doodles and floating hearts.

Built with React Native ([Expo](https://expo.dev)) and TypeScript. It has no server side.

- `App.tsx`: the pages, transitions and layout
- `src/slides.ts`: slide texts and photos (edit this to change the content)
- `src/Stamp.tsx`, `src/Decor.tsx`, `src/FloatingHearts.tsx`: stamp frames, drawings, hearts
- `assets/photos/`: the photos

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
- **Web browser:** press `w`.

Edit `App.tsx`, save, and the app reloads instantly.

## Useful commands

```bash
npx tsc --noEmit         # type-check
npx expo-doctor          # check dependencies and config
npx expo install <pkg>   # add a package at an SDK-compatible version
```
