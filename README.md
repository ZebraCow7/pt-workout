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

## Backup copy (runs without Claude)

`docs/` holds a standalone copy of the app that works in any browser. It saves your list and logs in that browser (localStorage) instead of your Claude account, and starts with the list as it was on Dec 15, 2026. It is separate from the Claude version: changes in one don't show up in the other. Hosted with GitHub Pages from the `docs` folder of `main`.
