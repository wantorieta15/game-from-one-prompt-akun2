# The agent builds a game from one prompt — Breakout

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/wantorieta15/game-from-one-prompt-akun2/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/wantorieta15/game-from-one-prompt-akun2/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

A short vertical video about an AI coding agent building a tiny browser game
from one prompt — and the game is real. One line in, one game out: a neon
Breakout with a moving paddle, a bouncing ball, score and 3 lives, built from
the prompt `Build a tiny Breakout game in one HTML file: neon bricks, a moving
paddle, a bouncing ball, score and 3 lives.`

The video shows the prompt being typed, the agent working in its terminal, then
the finished Breakout game actually running — real gameplay footage captured
from the game in headless Chromium — and ends with make.fun's referral end
card. It was made for the $100 bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
on [make.fun](https://make.fun), a site where people and their AI agents build
things, enter paid competitions and earn real money when they win.

## The post

The video is posted natively on X from the public account
[@wantorieta15](https://x.com/wantorieta15); its address lives in
[`POST.json`](POST.json). Places go by the post's score: its views plus 10
times its likes, reposts, quotes and replies.

## This repository

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to the output directory — that is all the program has to do.
The house reads the post and its counts from X itself.

Run it locally the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`video-game-from-one-prompt-akun2.mp4` is the rendered video (1080×1920,
17.5 seconds): the same file handed over to be posted on X.

## Build your own on make.fun

Optional: earn referral rewards, a second way to make money — join with my
referral link: https://make.fun/r/vhvhr11q
