# Last Orders

A phone-first seating puzzle roguelite. Heroes and monsters drink in the same cursed tavern: seat them so their tips combine, bet on the feuds, and hit the target by midnight.

It is one HTML page with the music beside it. No framework, no bundler.

**Play it:** https://tommycakes.github.io/last-orders/

## Run it

```
python3 tools/build.py
node tools/serve.js
```

Then open http://localhost:8124/index.html. Commit `index.html` after a build, because that is the version people play.

## Where things are

| Path | What it is |
| --- | --- |
| `src/engine.js` | The rules: guests, feuds, relics, recipes, pints, curses, rooms and targets. No drawing, so the bots use it too |
| `src/ui.js` | Screens, dragging, the payout sequence, music, saves and developer tools |
| `src/art.js` | Drawing: the room, the back bar, guests and icons |
| `src/page.html` | Markup and styles. The scripts, fonts and art are slotted in by the build |
| `index.html`, `*.mp3` | The built game and its audio, served by GitHub Pages. Built, so don't edit it by hand |
| `docs/` | Only sends old links to the new address |
| `tools/build.py` | Builds `index.html`, and a test copy in `dist/` |
| `tools/atlas.py` | Makes the sprite sheets from the original packs, which are not in this repo |
| `tools/bots.js` | Plays thousands of runs to check balance, such as `node tools/bots.js vet 200` |
| `tools/itch.sh` | Zips the game for itch.io. Bump `VERSION` in `src/ui.js` with each upload |
| `tests/run.sh` | Plays the game in a headless browser |

## Worth knowing

- Changing guests, relics or rules changes the daily run for everyone. Bump the `v3|` seed prefix in `src/engine.js` when you do.
- Some internal names are older than the theme: `local` is the Adventurer, `cat` the Goblin, `gossip` the Giant, `pirate` the Minotaur, `bounc` the Orc, `strange` the Rogue and `priest` the Cleric. Saves use them, so don't rename them.
- Developer tools are under Saves on the title screen.
- **Don't commit `art/` or the original packs.** The artist lets us ship the sprites inside the game, but not share them on their own. The build puts `art/` back from `index.html` when it is missing. See `CREDITS.md`.
- On itch.io the developer tools are hidden from players. Everywhere else they stay under Saves.
