# Hopeful · Case File 01

A playable, spoiler-light technical showcase for **Hopeful**, a winter mystery designed by **Marco Venturi**. This short portfolio adaptation isolates the loop **chat → merge → order → evidence → deduction**. It is separate from the full game and contains no media files, production saves, analytics, or credentials.

## Play locally

- Open `Hopeful-Case-File-01.html` directly in your browser for the offline version.
- To inspect the editable modules, serve the repository as a static directory and open `index.html`. To publish only the demo on a static host, upload the single offline file as `index.html`.
- EN and UA are available in the top bar. Try selecting two maps, combining the resulting compasses, then handing in the binoculars. Mouse, touch, and keyboard activation use the same rules.

## What to look at

| File | Responsibility |
| --- | --- |
| `engine.mjs` | Pure state transitions for selecting, combining, handing in, and revealing evidence |
| `main.mjs` | Rendering, focus restoration after a move, localization, and story flow |
| `styles.css` | Responsive phone layout and a reserved order-card footprint |
| `engine.test.mjs` | Merge, blocked tiles, order and deduction rules |
| `docs/layout-regression.md` | An actual regression from the full game and how it was verified |

Run the dependency-free tests: `node --test engine.test.mjs`. Regenerate the offline file: `node build.cjs`.

## Credits and scope

Marco Venturi developed the original concept, the playable prototype, and the game-design direction. AI-assisted visual iteration, testing, and the preparation of this standalone technical slice used ChatGPT / Codex. This repository is a deliberately small adaptation, not a claim of independently authored production engineering or the complete game's source.
