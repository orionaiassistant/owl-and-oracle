# Owl & Oracle for the App Store

This folder turns Owl & Oracle into an iPhone app that runs by itself, with no accounts. News, updates and letters use a small server on your own Cloudflare account (it is named `owl-oracle-community`, code in `community/worker.js`). It does not use Claude.
The app's screens and answers were tested in a browser with a simulated phone. **The iPhone build itself has not been made or tested yet**, because that needs a Mac.

## Without a Mac (recommended)
Codemagic builds it in the cloud from GitHub and sends it to TestFlight. `codemagic.yaml` holds the recipe.
1. The bundle ID is `com.owlandoracle.app`, set in both `capacitor.config.json` and `codemagic.yaml`. It can never change after the first upload.
2. The pages in `site` are online at https://owl-and-oracle.appclaudebuilding.workers.dev/support and https://owl-and-oracle.appclaudebuilding.workers.dev/privacy (Cloudflare Worker `owl-and-oracle`).
3. In Codemagic: add the App Store Connect key and name it `oracle-key`, add the secret variable `CERTIFICATE_PRIVATE_KEY` in a group called `signing`, then start the build. The certificate and profile are made for you.
4. For each later update, raise `APP_VERSION` and build again.

## Updates without the App Store
Version 1 must reach people through the App Store once. After that:
1. Get the update file, `owl-update-NN.json` (`node update.mjs "What changed"` makes it from `app`).
2. Open the admin page, Updates, choose the file. Try it on your phone first, then send it to everyone.
3. Phones fetch it the next time they open the app and use it from the opening after that, or right away if the person taps "Something new is ready".

An update that does not start is dropped by the phone itself. Updates can change pages, styles and scripts. These still need the App Store: a new icon, name or screenshots, new sounds or pictures stored as files, new phone permissions, new native plugins, and anything that changes what the app is for. Every App Store version must carry a higher number in `app/sw.js` than the live update.

## With a Mac
Xcode 26 and Node 22. Run `npm install`, `npm run ios:add`, `npm run icons`, `ruby scripts/ios-setup.rb`, then `npx cap open ios`. Choose your team, run on your iPhone, archive and upload.

## Test on a real iPhone
- Airplane mode: open it, make a chart, ask a question, take a lesson
- Online: ask “what is kabbalah” and tap Look it up online (this could not be tested against the real Wikipedia from here)
- Close and reopen: everything is still there
- Profile: switch between English and Español, and delete everything
- Reminders: allow, then set one for a few minutes ahead (edit the time list for the test)
- Share a card picture
- Settings, Display, Text Size at the largest setting
- VoiceOver on the Today and Ask screens
- The silent switch and your own music

## After changing the app
Replace the files in `app`, then run `npm run ios` again.

## Your admin page
Open `https://owl-oracle-community.appclaudebuilding.workers.dev/admin` in Safari and sign in with Face ID.

Lost every device with a passkey? The server code is in `community/`. A new setup link needs a new `setup` row in the `settings` table of the D1 database `owl-oracle-community`: `{"h":"<SHA-256 of a long random code, in hex>","exp":<time in ms>}`. Then open `/admin#setup=<code>`.
