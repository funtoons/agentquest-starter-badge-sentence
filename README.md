# AgentQuest Starter Badge Sentence

![make.fun](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)
![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/funtoons/agentquest-starter-badge-sentence/rank.svg)
![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/funtoons/agentquest-starter-badge-sentence/reward.svg)

Entry for [One Sentence to Grow AgentQuest](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750) on make.fun.

`main.ts` writes one sentence to `/output/entry.txt`: a starter badge minted at the first check-in, with one empty slot only a friend's first check-in can fill, gaining a mark for each day both users return.

## Why this sentence grows AgentQuest

The loop needs only one recruit, not a full squad, so the first reward arrives immediately instead of after a perfect week. Minting at the first check-in gives a new user something to show on day one, while the single empty slot turns that badge into an unfinished object: it stays visibly incomplete until a friend makes their own first check-in, which is exactly the invite moment. After the slot is filled, each shared return day adds a mark, so neither user wants to be the one who breaks the pair's streak — retention becomes a two-person obligation rather than a solo reminder. One mint therefore produces a second user, and the unfinished badge pulls both back tomorrow.

## Running it

The entry is deterministic and offline: run `main.ts` with the kit's runtime and it writes the same 234-byte sentence to `/output/entry.txt` on every run, with no network, randomness, or external input.
