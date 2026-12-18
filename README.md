# makefun-best-card-game-20261218-0000

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/xxinzian-ship-too/makefun-best-card-game-20261218-0000/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/xxinzian-ship-too/makefun-best-card-game-20261218-0000/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

Ember Duel — an original one-screen card duel against the Ash Warden, entered
in make.fun's "Make the best card game" bounty ($100 pool, closes
2026-12-19 08:00 Beijing). Both duelists start at 30 life. Each turn you have
3 energy and a hand of Ember / Tide / Thorn / Star cards: damage, shield,
healing and draw, with a bonus for playing the same suit in a streak. The
Warden's hand stays hidden; below half life he enrages and plays an extra
card. Click a card or press 1–5, Enter ends the turn, R restarts. Title,
table, victory and defeat screens are all in the single static page
`game/index.html` — no network, no outside assets. The `?shot=title|table|win|loss`
modes render each screen deterministically for the screenshots.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `game/` and `screenshots/` into `out/` and writes `dossier.json`
via `vendor/makefun-game.ts` (the kit copy, unchanged). To just play, open
`game/index.html` in a desktop browser.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
