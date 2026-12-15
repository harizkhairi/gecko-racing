# Gecko Racing · World Tour

**Can you read a graph by racing on it?** Pick the higher of two dots for a turbo start. Watch that same chart stretch out into a road. When you cross the finish line, the hills flatten onto a grid. Spot the highest point and win your first sticker.

[Try Solo Grand Prix](https://gecko-racing.victoriousrose7.chatgpt.site/#solo) · [Play World Tour](https://gecko-racing.victoriousrose7.chatgpt.site/) · [92-second product presentation](https://youtu.be/wZ0lQdaRdbw) · [English captions](demo.srt) · [Competition page](https://gecko-racing.victoriousrose7.chatgpt.site/entry)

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

## Try the lesson on one device

Open [Solo Grand Prix](https://gecko-racing.victoriousrose7.chatgpt.site/#solo) or choose **Classroom → Solo Grand Prix**. This is the self-guided version of the class lesson. It works offline with no account, room or second device.

1. Answer three warm-up questions about a peak, direction and trading volume.
2. Race Coconut Coast, Volcano Valley and Ocean Rush on the saved SOL and Orca SOL/USDC data. Each race awards up to 24 stars, 2 turbo points and 6 points for reading the finish graph.
3. Read three different graphs. **Your race report** separates the race score from the graph answers. Choose **See the clues** to inspect both attempts. The yellow circles show which observations decided the answer.

Each skill uses two distinct 12-hour windows outside its own race. The graphs are selected for readability, so the two checks can differ in difficulty. They are practice feedback. Solo answers stay in memory in this tab and never count towards a class report. Returning home clears them.

## Class Grand Prix

**On the projector** choose Classroom → Grand Prix. Select a source and the first 48-hour window. Open the lobby. The QR code and the eight characters are two ways to join. Up to 40 devices can join in the first five minutes. Each gets an animal name.

**On each player screen** answer three short graph questions. Wait for the teacher to start. When everyone is ready, the teacher presses Start race. A shared countdown opens three races with a five-minute time limit. Joining closes when the teacher starts. Lanes show sampled progress, updated every few seconds. Players can pause independently while the class clock continues.

**Score** up to 24 stars, 2 points for the launch decision and 6 for the finish question per race. The highest score among players who finish both checks and all three races wins. Equal scores share first. Reading the graph can make up for missed jumps.

**Check understanding** using different charts for the same skills before and after. Players locate a peak, compare endpoints and find the busiest hour. Each check uses 12 actual observations outside that skill's race window. Only players with both sets of answers enter the comparison. The teacher's **Save recap** file contains group counts, with no codes, nicknames or individual answers. Discuss the results, then choose **Close room → Delete room**. Like any short exercise with different questions, this cannot establish learning impact.

![Grand Prix board with three simulated racers](grandprix.png)

The recorded demo uses one teacher screen and three automated players in a test room. It shows the real classroom workflow with time condensed. Tests do not represent a school trial.

**On one device** use Classroom → Build a track. Try a mystery ride and discover the source after answering. Choose **Replay** after a solo race to scrub your recorded progress over the price line and the volume bars. Look for the jumps, bumps and boost locations. In **2 players**, the first answer stays hidden until both racers have made their choice.

## Self-paced classroom cup

1. On a teacher screen choose **Classroom → Host a class**, pick the starting topic and create a room. Keep this tab open. Creation starts a five-minute timer.
2. Up to 40 devices can scan the QR code or type the code under **Join a class**. Each gets an animal nickname. Play at your own pace through the same five courses.
3. Read the class totals for each question. For example, if the class locates peaks but struggles with movement, race Frosty Peaks again and discuss why a bumpy line can end near its starting point.
4. **Save recap** downloads a local text file with group totals, a question about the topic with the lowest accuracy, and optional prompts for teacher feedback.
5. **Close room → Delete room** removes that room's records. After five minutes the board remains readable to the host for five more minutes. Expired records are inaccessible and purged on the next room creation.

[Printable teacher sheet](Gecko-Racing-Teacher.html) · [Five-minute pilot and feedback template](Pilot.md)

No account, wallet, trading, ads, purchases or public ranking. The game asks for no names or email addresses. Progress, preferences and the best ghost stay in browser storage. Online rooms store the room code, hashed access tokens, seat numbers, timing, starting topic, answer correctness and star counts. Grand Prix also stores the selected price source, date offset, coarse race progress, points and two sets of three correctness bits. The teacher sees anonymous race progress and points alongside group totals. Individual check answers stay off the board. The lobby lasts up to five minutes. Access ends five minutes after the timer expires. Expired records are cleared on creation of the next room of that type. Classroom scores come from the browser and are for discussion, not formal assessment. The hosting provider handles ordinary web requests. QR codes are generated locally.

## How CoinGecko API is used

[Powered by CoinGecko API](https://www.coingecko.com/en/api). [SOL](https://api.coingecko.com/api/v3/coins/solana/market_chart?vs_currency=usd&days=7) and [BONK](https://api.coingecko.com/api/v3/coins/bonk/market_chart?vs_currency=usd&days=7) provide hourly USD observations. A race uses 48 observations. Each hourly price sets a road height. The shift in height follows the direction of the price change. The opening challenge compares two of these points. The finish question is computed from the track data, including both assets for Cosmic Circuit.

Teachers can also choose [Bitcoin](https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=7), [Ethereum](https://api.coingecko.com/api/v3/coins/ethereum/market_chart?vs_currency=usd&days=7) or [PAX Gold](https://api.coingecko.com/api/v3/coins/pax-gold/market_chart?vs_currency=usd&days=7). The three arrays in prix.js hold USD prices joined by exact timestamp to the 144 saved UTC hours in week.js. PAXG is tokenized gold. All Grand Prix players use the same saved series. After the first window, the next two start 48 and 73 positions later, wrapping across the 97 available start positions.

## How Solana is used

GeckoTerminal supplies hourly USD volume from two **Solana** Orca pools, [SOL/USDC](https://www.geckoterminal.com/solana/pools/Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE) and [BONK/SOL](https://www.geckoterminal.com/solana/pools/5zpyutJu9ee6jFymDGoK7F6S5Kczqtc9FomP3ueKuyA9).

- `courses.js` pairs each price timestamp with the preceding completed trading hour. The saved file `week.js` has 144 consecutive, aligned readings per asset. The last reading is 14 December 2026 at 05:00 UTC.
- In a 48-point window, the lowest and highest prices set the vertical range. Smooth interpolation joins the original readings. Apparent steepness is relative to that course. Each 12-hour block puts a boost pad at its busiest hour. Grand Prix uses BONK/SOL activity for BONK and SOL/USDC activity for the other price lines. This is a separate Solana volume series, labelled in the course builder. A new pad never shortens a running boost. Ocean Rush gives the busiest hour overall a gold-topped pad with a 1.25-second boost instead of 0.82 seconds. Its recap marks all four selected bars. Larger changes affect weather effects.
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

Visit http://127.0.0.1:4873/ and use two tabs to test a classroom. The local SQLite database resets when the preview stops. Use the public game for QR play across devices. The build creates `build/Gecko-Racing.html` and a self-contained Worker module in `build/worker.mjs`. To host rooms, bind a D1 database as `DB` and apply `0001_rooms.sql` and then `0002_prix.sql` before serving the Worker. The demo and source links point to the public repository.

Tests cover 1,455 warm-up and final graph pairs across the five sources, time alignment, incomplete observations, 582 course configurations, the 40-seat limit, teacher access, duplicate answers, synchronized launch, paired assessments, room expiry and deletion.


Built for Long Tail 2026, Consumer Apps, with Codex coding assistance. The kart, characters and scenery are drawn in Canvas. The demo uses recorded browser gameplay, a test classroom, animated graphs, original music and synthetic narration generated locally with Kokoro. Nunito, Luckiest Guy and Kazuhiko Arase's QR Code Generator include their licenses in this repository. Market data belongs to the respective providers.
