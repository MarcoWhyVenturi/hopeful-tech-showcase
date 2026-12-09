# Hopeful

[Play the actual Hopeful demo](https://marcowhyventuri.github.io/hopeful-tech-showcase/)

A winter mystery inside a phone. This is the opening of the original playable project, with its title art, group chat, merge board, order progression and Stella’s recording. The excerpt ends after the first investigation beat. Project and original game prototype: **Maruco Why**.

## What’s in this repository

- `index.html`: the browser build for the opening scene. It runs without a server or an account. It also opens locally.
- [The order-layout regression](docs/layout-regression.md): how an eight-pixel jump was isolated, fixed and checked in the actual game.
- No complete project, future chapter story data, project saves or development files.
- Background music in the demo: **Blue Snow Window**, created with ElevenLabs Music and embedded for in-game playback. The audio is not provided as a standalone download or licensed for reuse by this repository.

The demo uses separate local-save keys and supports English, Ukrainian and Russian. The actual implementation uses one inventory state for merge validity and order readiness, ties visible clues to the chat state and keeps the evidence archive available without charging the same clue twice. AI assistance was used in art iteration, implementation and QA.

The early simplified technical example is superseded by this actual playable build.
