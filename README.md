# Gecko Racing

Can you learn to read a graph by racing on it? A minute-long classroom activity for kids who are meeting line graphs for the first time. The kart follows real SOL price history. The player jumps over crabs, collects stars and finds the highest point on the very same graph after the race.

[Play Gecko Racing](https://gecko-racing.victoriousrose7.chatgpt.site/) · [Watch a 54-second demo](https://gecko-racing.victoriousrose7.chatgpt.site/demo.mp4)

![Gecko Racing on Palm Bay](intro.png)

## Pass the screen

Choose **Class cup** to race on one device. Player 1 drives and answers the peak question. Player 2 chases a translucent recording of the first run. Each star earns a point. Spot the peak for three more. The faster time breaks a tie. The recording stays in memory for the round. No names or accounts.

**Daily cup** picks 48 consecutive hours from the saved week, shifting the start by 37 hours each UTC day across 97 possible windows. It records the best score for the day on the device. The hills come from the saved week even if you refreshed the solo tracks. Races use a fixed 120 Hz simulation. Class ghosts record 30 positions a second.

## Run it

1. Clone or download and unzip the repository.
2. Open `index.html` in a modern browser. Alternatively run `python -m http.server 8000 --bind 127.0.0.1` in the repository and open [localhost](http://127.0.0.1:8000).
3. Select **Race!**. Tap, click the road, or press Space or Up to jump. Press P or use the pause button to take a break. Finish two races to unlock both extra paint colours.
4. For a quick data check with Node.js 18 or later, run `node test.cjs`. The game itself needs no runtime installation, account, wallet, API key or package manager. The included `.env.example` documents the empty configuration.

## How CoinGecko API is used

[Data by CoinGecko API](https://www.coingecko.com/en/api). The [SOL market chart](https://api.coingecko.com/api/v3/coins/solana/market_chart?vs_currency=usd&days=7) supplies the hourly USD observations. Each course uses 48 consecutive values. An hour spans 170 game units. We normalise each slice independently and ease between heights without changing the direction of any slope. The race map, road and peak question use the same observations. The first occurrence of the maximum determines the answer. The three tracks use different vertical scales, so their apparent steepness cannot be compared as returns.

## How Solana is used

[Orca SOL/USDC on Solana](https://www.geckoterminal.com/solana/pools/Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE) supplies real pool activity through the public [GeckoTerminal hourly OHLCV endpoint](https://api.geckoterminal.com/api/v2/networks/solana/pools/Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE/ohlcv/hour?aggregate=1&limit=169&currency=usd). Each price pairs with the preceding completed hour of swap volume in USD. In each 12-hour block, we select the busiest of seven eligible hours, indices 3 through 9, to place a speed boost. Keeping pads apart gives the player time to react. Changing the volume changes when the kart accelerates. The integration is read-only.

![A boost and a jump on a real price curve](leap.png)

## Classroom mode and data freshness

The included snapshot in `week.js` contains 144 matched observations from 8–14 December 2026 UTC. Each row holds UTC seconds, SOL price and the prior pool hour’s volume. The game opens with this historical snapshot so a class can race the same course, even offline. **How tracks work → Refresh tracks** requests both public feeds on demand. If a browser blocks a request, a rate limit applies or hours are missing, the current tracks stay playable. A refresh lasts until reload. Best star counts are per island across weeks. Sound is opt-in. Only paint, finishes and scores are stored locally. The game asks for no personal details and includes no purchases, ads, tracking SDKs or trading.

**Try it in class.** Ask children to point to a peak before a race, follow the yellow dot as they climb, and check their prediction at the finish. Ask why a steep hill on one island might represent a smaller change than a gentle hill on another.

![Today’s route in the Daily cup](select.png)
![Peak quiz after the race](correct.png)

## Project notes

Built from scratch during Long Tail 2026 for the Consumer Apps track with AI coding assistance from Codex. All characters, scenery and gameplay are drawn in code. `art.js` draws the sprites. `courses.js` validates the two series and builds the course. `game.js` handles controls, simulation, sound, scoring and the quiz. No external scripts or build step are required.

Nunito is distributed under the SIL Open Font License in `nunito-license.txt`. Luckiest Guy is distributed under Apache 2.0 in `luckiestguy-license.txt`. Market data belongs to its respective providers.
