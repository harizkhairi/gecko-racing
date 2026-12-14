# Gecko Racing · World Tour

**Can you read a graph by racing on it?** Drive over 48 hours of real data. When you cross the finish line, the hills flatten onto a grid. Spot the highest point and win your first sticker.

[Play World Tour](https://gecko-racing.victoriousrose7.chatgpt.site/) · [90-second gameplay demo](https://gecko-racing.victoriousrose7.chatgpt.site/demo.mp4) · [Competition page](https://gecko-racing.victoriousrose7.chatgpt.site/entry)

![Gecko jumping over a crab on Coconut Coast](leap.png)

## Pixel edition

The kart, animals, terrain, map and the Grid lettering are original pixel art. During races, each course uses two cached scenery layers. Their colours move toward a local sky tone by 39–42% for distant features and 30–33% for closer features. The racer, track, pickups, hazards and controls keep their full colours. Title art retains its original contrast. The home screen scrolls under Gecko. Sampling the road under both wheels keeps the kart aligned with the hills. The race camera shows 15% more track in landscape. Text sits on solid backgrounds. The driver and kart are drawn at twice the terrain resolution. The kart travels about 18% faster than the previous edition. The jump arc stays the same and the wider star and gem pickup windows account for the higher speed. The title sign has waving flags and a moving reflection. A giant octopus rises from Coconut Coast and Volcano Valley erupts in the distance. Each track has one landmark that drifts right to left with race progress. It moves more slowly than the other scrolling layers and stays in view on narrow screens. Reduced motion keeps it centred. The other courses feature Mount Fuji, a striped lighthouse, Saturn and a cratered moon. The landmarks stay behind the track. The renderer samples road heights at both axles. Each chassis pose includes its own painted 7 while the wheels and face stay aligned to the pixel grid. Frosty Peaks uses a level lift and Ocean Rush has two sets of breaking waves. The same technique works through takeoff and landing. The cape flutters from a fixed point at the neck. Each landscape has moving landmarks and each obstacle has an idle animation. The collision points stay fixed. Pause freezes the scene, and reduced motion disables the decorative loops. Run `node test.cjs` to check the course rules and classroom logic.

## Try it in 40 seconds

Choose **Race!** The kart drives itself. Tap the playfield or press Space to jump. Pick up stars and a pink gem. Watch the road at the finish, then choose where the highest point was. A correct first answer earns three extra points. Solo players get a hint and a second try. Use P to pause and the speaker for optional sound.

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

Find gems in three different worlds to open **Starfall Sprint** in Stickers. Race your best run, unlock helmets and vehicles, or try the Daily cup. The cup rotates through 97 windows from the saved observations at midnight UTC. **2 players** passes one device between friends. Player two sees a replay of player one's actual run.

## Classroom cup

1. On a teacher screen choose **Classroom → Host a class**, pick the starting topic and create a room. Keep this tab open. Creation starts a five-minute timer.
2. Up to 40 devices can scan the QR code or type the code under **Join a class**. Each gets an animal nickname. Play at your own pace through the same five courses.
3. Read the class totals for each question. For example, if the class locates peaks but struggles with movement, race Frosty Peaks again and discuss why a bumpy line can end near its starting point.
4. **Close room → Delete room** removes that room's records. After five minutes the board remains readable to the host for five more minutes. Expired records are inaccessible and purged on the next room creation.

No account, wallet, trading, ads, purchases or public ranking. The game asks for no names or email addresses. Progress, preferences and the best ghost stay in browser storage. Online rooms store the room code, hashed access tokens, seat numbers, timing, starting topic, answer correctness and star counts. The teacher sees aggregates only. Classroom scores come from the browser and are for discussion, not formal assessment. The hosting provider handles ordinary web requests. QR codes are generated locally.

## How the data becomes a course

[Powered by CoinGecko API](https://www.coingecko.com/en/api). [SOL](https://api.coingecko.com/api/v3/coins/solana/market_chart?vs_currency=usd&days=7) and [BONK](https://api.coingecko.com/api/v3/coins/bonk/market_chart?vs_currency=usd&days=7) provide hourly USD observations. GeckoTerminal supplies hourly USD volume from two **Solana** Orca pools, [SOL/USDC](https://www.geckoterminal.com/solana/pools/Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE) and [BONK/SOL](https://www.geckoterminal.com/solana/pools/5zpyutJu9ee6jFymDGoK7F6S5Kczqtc9FomP3ueKuyA9).

- `courses.js` pairs each price timestamp with the preceding completed trading hour. The saved file `week.js` has 144 consecutive, aligned readings per asset. The last reading is 14 December 2026 at 05:00 UTC.
- In a 48-point window, the lowest and highest prices set the vertical range. Smooth interpolation joins the original readings. Apparent steepness is relative to that course. Each 12-hour block puts a boost pad at its busiest hour. Larger changes affect weather effects.
- **How tracks work → Refresh tracks** requests the four public feeds for solo and two-player mode. If any feed is unavailable, incomplete, older or misaligned, the existing tracks stay playable. The Daily cup and classroom use the fixed snapshot for fairness.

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
