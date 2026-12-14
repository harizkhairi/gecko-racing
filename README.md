# Gecko Racing · World Tour

**Can you read a graph by racing on it?** Pick the higher of two dots for a turbo start. Watch that same chart stretch out into a road. When you cross the finish line, the hills flatten onto a grid. Spot the highest point and win your first sticker.

[Play World Tour](https://gecko-racing.victoriousrose7.chatgpt.site/) · [90-second gameplay demo](https://gecko-racing.victoriousrose7.chatgpt.site/demo.mp4) · [Competition page](https://gecko-racing.victoriousrose7.chatgpt.site/entry)

![Gecko jumping over a crab on Coconut Coast](leap.png)

## Why a race?

A child can point to a hill before they know what a peak is. On Coconut Coast, the tallest hill, the highest price and the highlighted dot at the finish are the same observation. Ask the player to point to it. On Ocean Rush, ask why there are four blue pads but only one gold-topped one.

## Try it in 40 seconds

Choose **Race!** Pick A or B on the price chart, press 1 or 2, or skip. A higher dot earns a short boost. The kart drives itself. Tap the playfield or press Space to jump. Half the stars sit in pairs above obstacles. Time your jumps to earn a clean lap and find the pink gem. Watch the road at the finish, then choose where the highest point was. A correct first answer earns three extra points. Solo players get a hint and a second try. The recap marks the evidence on the chart. A perfect lap takes all 24 stars, no hits and a correct first answer. Use P to pause and the speaker for optional sound.

![The course turns back into the original price graph](correct.png)

## Five worlds, five questions

| World | Source | What to look for |
| --- | --- | --- |
| Coconut Coast | SOL | Which third contains the highest point? |
| Volcano Valley | BONK | Did the line finish higher or lower than it started? |
| Frosty Peaks | SOL | Which third has the largest sum of absolute hourly percentage moves? |
| Ocean Rush | BONK/SOL | Which third contains the busiest hour by pool volume? |
| Cosmic Circuit | SOL and BONK | Which line finished higher after both started at 0%? |

![Choose a world on the illustrated island map](select.png)

Find gems in three different worlds to open **Starfall Sprint** in Stickers. Race your best run, unlock helmets and vehicles, or try the Daily cup. The cup keeps a local daily streak. Choose **Save card** for a PNG with the graph, date, score and time. Nothing is posted. **2 players** passes one device between friends. Player two sees a replay of player one's actual run.

## Classroom cup

1. On a teacher screen choose **Classroom → Host a class**, pick the starting topic and create a room. Keep this tab open. Creation starts a five-minute timer.
2. Up to 40 devices can scan the QR code or type the code under **Join a class**. Each gets an animal nickname. Play at your own pace through the same five courses.
3. Read the class totals for each question. For example, if the class locates peaks but struggles with movement, race Frosty Peaks again and discuss why a bumpy line can end near its starting point.
4. **Save recap** downloads a local text file with group totals, a question about the topic with the lowest accuracy, and optional prompts for teacher feedback.
5. **Close room → Delete room** removes that room's records. After five minutes the board remains readable to the host for five more minutes. Expired records are inaccessible and purged on the next room creation.

[Printable teacher sheet](Gecko-Racing-Teacher.html) · [Five-minute pilot and feedback template](Pilot.md)

No account, wallet, trading, ads, purchases or public ranking. The game asks for no names or email addresses. Progress, preferences and the best ghost stay in browser storage. Online rooms store the room code, hashed access tokens, seat numbers, timing, starting topic, answer correctness and star counts. The teacher sees aggregates only. Classroom scores come from the browser and are for discussion, not formal assessment. The hosting provider handles ordinary web requests. QR codes are generated locally.

## How CoinGecko API is used

[Powered by CoinGecko API](https://www.coingecko.com/en/api). [SOL](https://api.coingecko.com/api/v3/coins/solana/market_chart?vs_currency=usd&days=7) and [BONK](https://api.coingecko.com/api/v3/coins/bonk/market_chart?vs_currency=usd&days=7) provide hourly USD observations. A race uses 48 observations. Each hourly price sets a road height. The shift in height follows the direction of the price change. The opening challenge compares two of these points. The finish question is computed from the track data, including both assets for Cosmic Circuit.

## How Solana is used

GeckoTerminal supplies hourly USD volume from two **Solana** Orca pools, [SOL/USDC](https://www.geckoterminal.com/solana/pools/Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE) and [BONK/SOL](https://www.geckoterminal.com/solana/pools/5zpyutJu9ee6jFymDGoK7F6S5Kczqtc9FomP3ueKuyA9).

- `courses.js` pairs each price timestamp with the preceding completed trading hour. The saved file `week.js` has 144 consecutive, aligned readings per asset. The last reading is 14 December 2026 at 05:00 UTC.
- In a 48-point window, the lowest and highest prices set the vertical range. Smooth interpolation joins the original readings. Apparent steepness is relative to that course. Each 12-hour block puts a boost pad at its busiest hour. Ocean Rush gives the busiest hour overall a gold-topped pad with a 1.25-second boost instead of 0.82 seconds. Its recap marks all four selected bars. Larger changes affect weather effects.
- **How tracks work → Refresh tracks** requests the four public feeds for solo and two-player mode. If any feed is unavailable, incomplete, older or misaligned, the existing tracks stay playable. Classrooms always use the fixed snapshot so the printed answers stay accurate.
- Daily cup checks both feeds for each asset, then locks 48 readings ending at midnight UTC. A validated pair is cached for the day on that device. Opening the offline game, starting while the check is pending or missing readings selects a dated, rotating course from the saved week. Compare scores on the same course. A race never changes after the start.

## Art and accessibility

Original pixel art, a small bitmap alphabet and six parallax landscapes are drawn in Canvas. Soft background colours keep the track legible. Sampling the road at the wheels sets the chassis angle. The 7 rotates with the body. The driver stays on the pixel grid, and the cape follows its attachment point. Reduced motion freezes decorative cycles and skips graph zooms. Sound is optional. Use P to pause, Space to jump, and number keys to answer.

## Run it yourself

Open `index.html` in a modern browser. The game runs without a network connection except for refreshes and multi-device rooms. Fonts and scripts are local. No package install or API key is required.

With Node.js 24 or newer, run these from the repository root.

```sh
node test.cjs
node build.cjs
node preview.mjs
```

Visit http://127.0.0.1:4873/ and use two tabs to test a classroom. The local SQLite database resets when the preview stops. Use the public game for QR play across devices. The build creates `build/Gecko-Racing.html` and a self-contained Worker module in `build/worker.mjs`. To host rooms, bind a D1 database as `DB` and apply `0001_rooms.sql` before serving the Worker. The demo and source links point to the public repository.

Tests cover time alignment, incomplete observations, 582 course configurations, the 40-seat limit, teacher access, duplicate answers, room expiry and deletion.

![Gecko Racing World Tour home screen](intro.png)

Built for Long Tail 2026, Consumer Apps, with Codex coding assistance. The kart, characters and scenery are drawn in Canvas. The demo uses recorded browser gameplay, a test classroom, on-screen captions and synthesized music. Nunito, Luckiest Guy and Kazuhiko Arase's QR Code Generator include their licenses in this repository. Market data belongs to the respective providers.
