# Astral Tide

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/jimmylovnjames/astral-tide/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/jimmylovnjames/astral-tide/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

An original offline celestial tactical card duel built with static HTML, CSS, ES modules, inline SVG art, and procedural WebAudio sound effects.

Command four arcane suits (Solar, Lunar, Verdant, Umbral), ride the rotating Astral Tide to trigger Tide Surge bonuses, summon permanent Relic Constructs, and shatter the Tidekeeper's 30 Life before your Starlight fades.

## Controls

- **Mouse**: Click cards to play, click End Turn, or select difficulty on the title screen.
- **Keyboard**: `1`-`6` or `ArrowLeft`/`ArrowRight` to select a card, `Enter` to play, `Space` or `E` to End Turn, `H` for Rules, `M` to mute SFX, `R` to restart.

## Run it

```sh
node serve.ts --port 8080
```

Then open `http://localhost:8080` in desktop Chrome.

To build the make.fun output bundle and dossier locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
