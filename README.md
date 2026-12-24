# PT workout

A phone-first tracker for a physical therapy home exercise program.

The live app is a Claude artifact: https://claude.ai/artifact/7HUwrW7hqchbf7tpkZnWdz
This repository is a copy of its code, kept so the app can't be lost.

## What it does

- **Exercises tab:** one card per exercise, worked through in order. It remembers where you stopped, so the next session picks up there. Shuffle the order if you want variety.
- **Multiple sets:** log reps and pounds (or band color) for each set. Each card shows recent sessions, a full history and a progress chart.
- **Stretches tab:** stretches with built-in hold timers.
- Add, edit, reorder and remove exercises and stretches from inside the app.

## Files

- `index.html` is the whole app (styles, script and the built-in exercise pictures are inline).
- `img/` holds the extra stretch pictures the app loads.

## Where the data lives

Your exercises and workout history are saved by the Claude artifact's built-in storage on your Claude account, not in this repository. `index.html` expects that storage (`window.claude`), so opening the file directly in a browser shows the layout but can't load or save your list. To run it outside Claude, the storage code in `connect()` would need to be swapped for something like the browser's localStorage.

## Updating this copy

When the artifact changes, ask Claude to sync the latest version of the "PT exercises" artifact into this repo.

## Phone app (runs without Claude)

`docs/` is a stand-alone copy of the app, hosted at https://zebracow7.github.io/pt-workout/. Add it to the iPhone home screen from Safari (Share, then Add to Home Screen) and it opens full screen and works offline.

- It saves your list and logs on the phone (browser storage), not in your Claude account, so the two versions don't sync.
- It starts with the exercise list only. Your logs and notes stay private: bring them in with **Backup & import** at the bottom of the app, using a backup file.
- Updates never wipe what's on the phone. New exercises are added and details are refreshed only where you haven't changed them yourself.
- `sw.js` caches the app for offline use. Bump its `VERSION` when files change.
