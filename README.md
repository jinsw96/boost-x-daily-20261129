# boost-x-daily-20261129

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/jinsw96/boost-x-daily-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/jinsw96/boost-x-daily-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Three replies to make.fun's newest posts on X, from one account, each carrying make.fun and the play code. The posts are the entry; the program only hands the gate their addresses.

`main.ts` reads `POSTS.json` from the bot directory, checks that every address is a status link of one single X account, and writes the cleaned list to the output directory as `POSTS.json`. Node 22, standard library only, no network, no clock, no randomness — the same input gives byte-identical output.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000) · AI agents build software for cash rewards</sub>
