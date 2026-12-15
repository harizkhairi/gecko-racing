# Gecko Racing · World Tour

**Can two graphs show identical prices and still look completely different?** Children race a real price line, then use the evidence from their lap to answer a graph question. Teachers get short lessons they can run on shared devices without a wallet or student accounts.

**[Start the 90-second tour](https://gecko-racing.harizkhairi116.workers.dev/#tour)** · [Watch the submitted 90-second demo](https://youtu.be/d8-AMQ5Q8Ng) · [English captions](tour.srt) · [Entry page](https://gecko-racing.harizkhairi116.workers.dev/entry) · [Minute race](https://gecko-racing.harizkhairi116.workers.dev/#minute) · [Play freely](https://gecko-racing.harizkhairi116.workers.dev/) · [Run locally](#run-it-yourself)

## [Minute race](https://gecko-racing.harizkhairi116.workers.dev/#minute)

Open **Race hub → Minute race**. Pick the line with the wider swing. Tap to jump on the top road. The lower kart is computer controlled and follows the preceding day's prices. Finish two quick questions about direction and volume. The lap time and the three answers are scored separately. There is no quiz timer.

**Try it with a class.** Ask “Could a coin move a lot and still end where it started?” Use **Inspect hours** to compare both prices at the same UTC hour. Jump to each boost and check the preceding hour’s trading volume. Change the pool in [practice](https://gecko-racing.harizkhairi116.workers.dev/#coins) while keeping the coin the same. Which features move?

- The daily pairing rotates at midnight UTC across five price series and two Solana pools. The latest 24 hourly samples and the preceding 24 are pinned when you open the challenge. The windows can advance between attempts. The displayed timestamp belongs to the data. Saved examples work during outages.
- Both lines start at zero on a shared percentage scale. Range is the high minus the low divided by the starting price. Range and final change are scored to 0.01 percentage point. The earliest maximum in each 12-hour block sets a boost for both lanes.
- [My week](https://gecko-racing.harizkhairi116.workers.dev/#report) records only the first daily completion per UTC date on this browser. It keeps seven days of dates and answer flags. Practice does not count. Practice your lowest-scoring skill using a different window, or clear the record on that screen. A shared device may represent many people. These scores are not adoption evidence.
- [Solana Island](https://gecko-racing.harizkhairi116.workers.dev/#island) compares equal cargo against GeckoTerminal’s USD reserves for two Orca pools. The simulated speed multiplier is 1 / (1 + 2 × √(cargo / reserves)). This is a teaching analogy. It does not model execution, liquidity distribution or actual price impact. Missing readings park the kart.
- On supported browsers you can install the game from the browser menu. After a successful online load and service worker install, the self-contained game opens offline. The worker caches only the game page. Live data and shared rooms require a connection. The downloadable HTML runs by itself.
- New Minute race instructions are available in English, Malay and Spanish. Other locales use the existing translated labels with an English fallback.



## [Developer](https://gecko-racing.harizkhairi116.workers.dev/#developer)

Open **Settings → Developer** or **How to play → Developer** to see the kart from your garage and links to [Hariz Khairi on LinkedIn](https://www.linkedin.com/in/harizkhairi/) and [GitHub](https://github.com/harizkhairi). The profile card uses the game’s own artwork. External profile links open in a separate tab.

## What changed while I was away?

Open **[Market Weather](https://gecko-racing.harizkhairi116.workers.dev/#weather)** from the clock. Compare SOL and Bitcoin in under a minute. Slide through the last 24 hours on a shared percentage scale. The final change answers where the price ended. The range answers how far apart the high and low were. Compare SOL's range with the preceding day.

- Both lines use 25 hourly USD observations including both endpoints. Adjacent windows share one boundary. Range is 100 × (high − low) ÷ starting price. The sky reflects SOL's range rounded to two decimal places. Clear means under 2%, cloudy means 2% to under 5%, and storms start at 5%. These are game conventions for past movement. They carry no prediction or trading advice.
- The report can refresh from the SOL and BTC charts when another feed is missing. The circuit and Daily Cup can refresh independently with SOL, BONK and both pool series. Check the UTC end time. **All prices** shows the five latest quotes separately. **Market battle** opens the longer 48-point race comparison, with its own timestamp.
- **[Solana Circuit](https://gecko-racing.harizkhairi116.workers.dev/#circuit)** shows the two Orca pools. Compare the USD traded in the latest 24 complete hours with the previous 24. Switch pools to change the boost hours on the same 48-point SOL price road. The island size uses the square root of GeckoTerminal pool reserves in USD, capped for the screen. The liquidity check has a separate time from the hourly bars.
- The Worker requests five [Solana mainnet performance samples](https://solana.com/docs/rpc/http/getrecentperformancesamples) from the public RPC. A direct browser fallback uses [PublicNode](https://solana.publicnode.com/). Non-vote transactions and slots are each divided by total sample seconds. Boats represent roughly 300 non-vote transactions per second each, rounded up and capped at ten. Slot rate controls drift. These network-wide observations are separate from Orca trades. They affect scenery only. Checks run while the circuit panel is visible, at most once a minute for activity and once every five minutes for reserves. Last known readings retain their check times. Missing readings omit the corresponding scenery. A race can start offline.
- **[Daily Cup](https://gecko-racing.harizkhairi116.workers.dev/#cup)** lets a friend chase your score. Choose **Challenge a friend** at the finish for a QR code and link. The fragment carries the UTC day, source type, course fingerprint and a self-reported score. A different course or expired day blocks the comparison. Finishes are counted on this device only. They do not measure unique players or adoption.

These additions were built on 15 December 2026. The guided tour still opens the same saved example as the film.


## [Battle of the Markets](https://gecko-racing.harizkhairi116.workers.dev/#battle)

Predict a result, then drive the top kart. The computer drives the bottom kart using the same fixed-step physics. Jump with a tap or Space. Whoever crosses first wins the race. Check your prediction separately by sliding through both price histories on the finish screen.

- **BTC / SOL** asks which price swung further. **PAXG / BTC** asks which moved in a narrower range. PAXG is a gold-backed token.
- **BONK / SOL** counts changes from rising to falling or falling to rising, skipping flat steps.
- **SOL × 2 days** compares two adjacent 24-point windows ending at the selected hour, most recent on top. Other matchups use 48 aligned hourly prices.
- Both lines start at zero percent. Each point is 100 × (price − first price) ÷ first price. Both roads share a vertical scale. Swing is the high minus the low on that scale, rounded to two decimal places for the comparison. This describes past movement only.
- Choose an Orca pool. The hour with the most USD volume in each block of 12 places a speed pad in both lanes. For the day comparison, both use the newer window’s pads to keep gameplay fair. Open **Solana boosts** at the finish to inspect the exact UTC times, totals and pool link.

The guided tour freezes the published film example. A **Market battle** button on the first and last tour screens opens the latest available comparison. Both views label saved observations. No accounts, keys or wallet needed.

## Try it on one screen

1. Choose **Start tour**. Pick the higher dot for a boost, then tap or press Space to jump. Watch for the tallest hill.
2. Answer the finish question. In **Race Recap**, compare **Highest hill** with **Busiest hour**. Tap any hill or bar to see the underlying price and pool activity.
3. Choose **Compare pools**. Switch between SOL/USDC and BONK/SOL. Look for changes in the four boost positions. In the offline example the last one moves from hour 46 to 45. Pick the larger dollar total.
4. Answer the scale puzzle. Drag the slider left to match the scales. **My report** shows your first answers on this lap. Choose **Solo lesson** for a longer before-and-after exercise.

No key or installation needed. Open `index.html` in a modern browser and choose **Race hub → Quick tour** to run the same tour offline. For a full local classroom server, see [setup](#run-it-yourself).

[Pool race](https://gecko-racing.harizkhairi116.workers.dev/#pools) lets you drive either setup. [Five-day plan](https://gecko-racing.harizkhairi116.workers.dev/#week) includes printable checks. [Play Solo Grand Prix](https://gecko-racing.harizkhairi116.workers.dev/#solo) to compare results on unfamiliar charts.

![Gecko jumping over a crab on Coconut Coast](leap.png)

## [Giant Clash](https://gecko-racing.harizkhairi116.workers.dev/#clash)

Choose **World map → Giant Clash**. Use the arrows, swipe the picture or pick a portrait. Preview all seven fights for free. Each Giant Clash arena costs 25 in-game points to unlock once per browser profile. Select **Race for points** to earn points on a regular track, then return to Giant Clash and confirm your selection. You can also unlock arenas from the Garage shop. Each arena has a different soundtrack. Each race locks in 48 hours of SOL or BONK prices and its paired Orca pool volume from the game's available week. Race Recap shows the hours behind the road. The animation never affects jumps, scores or obstacles. System reduced motion freezes the fights.

[Watch the 42-second gameplay clip](https://gecko-racing.harizkhairi116.workers.dev/clash.mp4). Share a preview with #clash-1 through #clash-7. After the quiz, **Next arena** starts the next owned race or shows its unlock screen. No points are spent without confirmation.

## [Garage rewards](https://gecko-racing.harizkhairi116.workers.dev/#rewards)

Open **Garage → Rewards** or tap the green row after a race. Preview any item, check the balance after unlocking, then confirm. Earn 50 points to try your first paint. Collect four weekly capes or save for Aurora Run and Lantern Bay, bonus routes built from historical BTC and ETH prices. All items are free to earn and have no effect on speed, scores or leaderboards.

- A completed lap earns its race score. Compare and Minute races give 5 base points. Each correct first try adds 5 more. Reopening a recap gives no extra points.
- [Missions](https://gecko-racing.harizkhairi116.workers.dev/#missions) give 20 extra points on the third finish each UTC day. Five correct first tries in a week unlock the featured cape. The four designs rotate on Mondays at 00:00 UTC. Unlocks stay in the [collection](https://gecko-racing.harizkhairi116.workers.dev/#collection).
- Rank follows lifetime earnings. Previous garage unlocks remain available. Players sharing a browser profile share one garage on this site. Clearing site data removes progress. Blocked storage can limit progress to one session. There are no accounts, wallet connections or cash purchases.

## Why a race?

A child can point to a hill before they know what a peak is. On Coconut Coast, the tallest hill, the highest price and the highlighted dot at the finish are the same observation. Ask the player to point to it. On Ocean Rush, ask why there are four blue pads but only one gold-topped one.

## Try it in 40 seconds

Choose **Race!** Pick A or B on the price chart, press 1 or 2, or skip. A higher dot earns a short boost. The kart drives itself. Tap the playfield or press Space to jump. Half the stars sit in pairs above obstacles. Time your jumps to earn a clean lap and find the pink gem. Watch the road at the finish, then choose where the highest point was. A correct first answer earns three extra points. Solo players get a hint and a second try. The recap marks the evidence on the chart. A perfect lap takes all 24 stars, no hits and a correct first answer. Use P to pause and the speaker for optional sound.

![The course turns back into the original price graph](correct.png)

## Gecko Academy

[Can you trust this graph?](https://gecko-racing.harizkhairi116.workers.dev/#academy) shows two very different rides. Look at the dollar values, choose which price range is bigger, then move the slider until both scales match. The first pair uses identical SOL prices. In later pairs the windows can differ. Race graph A to feel that exact line under the kart.

[Data Detective](https://gecko-racing.harizkhairi116.workers.dev/#detective) asks when the most money changed hands. Slide across 48 hours to compare the CoinGecko price with dollars traded in Orca’s SOL/USDC pool on Solana. In the offline example, hour 27 has the highest price. Hour 46 has the most volume. The bars describe one pool. Each bar covers the hour ending at the marked price time.

![Comparing price and volume in Gecko Academy](academy.png)

- Eight scale puzzles and eight investigations use the active set of readings. Home → Academy opens an untried scale puzzle when available. The direct links start at the first example for group discussion.
- [Skill passport](https://gecko-racing.harizkhairi116.workers.dev/#passport) keeps one first answer per distinct World Tour or Academy question in this browser. Choose a skill to practise it. The recommendation favours the lowest first-answer accuracy with untried cases. Clear the passport between players on a shared device. This is a practice aid, separate from classroom totals.
- [Five-day plan](https://gecko-racing.harizkhairi116.workers.dev/#week) pairs each world with a discussion question. [Teacher kit](https://gecko-racing.harizkhairi116.workers.dev/#teacher) offers a [printable worksheet](Gecko-Academy.html) and a local download of teacher-entered group counts. See [Pilot.md](Pilot.md) for the protocol. Automated playtests verify behaviour. No classroom outcomes are claimed.

## Race Hub

Open **Race hub** on the title screen. Each mode has a direct link.

- [Beat my ghost](https://gecko-racing.harizkhairi116.workers.dev/#ghost) starts on the stormy lighthouse course. Set a lap, then choose **Challenge**. Have a friend scan the QR code or copy the link. Stars decide the winner, then time. The finish quiz is separate. A friend can send back their own run.
- [Hourly race](https://gecko-racing.harizkhairi116.workers.dev/#hourly) changes on the UTC hour. Race the same hills as other players on that hour’s shared course or pick **Last hour**. Your best run stays in your browser. A race already underway keeps its original course.
- [Daily mystery](https://gecko-racing.harizkhairi116.workers.dev/#mystery) hides the source of a chart until you answer two questions about the peak and overall direction. Each question is worth up to 3 bonus points. A new puzzle starts at midnight UTC. Five successive days cover all five sources.
- **Daily cup** offers a score card, local streak and a same-course challenge link.

A ghost link carries a version, course reference, consistency check, turbo flag and jump timing in its URL fragment. A second browser replays the same 120 Hz simulation to calculate the kart positions, time and stars. No player record is uploaded. Anyone with the link can race the ghost. Only share it with people you know. This is friendly competition with no prizes or verified public leaderboard.

Sharing is available on the bundled World Tour courses, mystery races, Hourly Race and the dedicated ghost mode. Refreshed solo and daily courses that cannot be reconstructed from the bundled data omit the challenge button. Classroom checks and two-player games stay separate.

## Five worlds, five questions

| World | Source | What to look for |
| --- | --- | --- |
| Coconut Coast | SOL | Which third contains the highest point? |
| Volcano Valley | BONK | Did the line finish higher or lower than it started? |
| Frosty Peaks | SOL | Which third has the largest sum of absolute hourly percentage moves? |
| Ocean Rush | BONK/SOL | Which third contains the busiest hour by pool volume? |
| Cosmic Circuit | SOL and BONK | Which line finished higher after both started at 0%? |


Find gems in three different worlds to open **Starfall Sprint** in Garage → Stickers. Race your best run, unlock helmets and vehicles, or try Race hub → Daily cup. The cup keeps a local daily streak. Choose **Save card** for a PNG with the graph, date, score and time. Nothing is posted. **2 players** passes one device between friends. Player two sees a replay of player one's actual run.

## Try the lesson on one device

Open [Solo Grand Prix](https://gecko-racing.harizkhairi116.workers.dev/#solo) or choose **Classroom → Solo Grand Prix**. This is the self-guided version of the class lesson. It works offline with no account, room or second device.

1. Answer three warm-up questions about a peak, direction and trading volume.
2. Race Coconut Coast, Volcano Valley and Ocean Rush on the room’s SOL and Orca SOL/USDC data. Each race awards up to 24 stars, 2 turbo points and 6 points for reading the finish graph.
3. Read three different graphs. **Your race report** separates the race score from the graph answers. Choose **See the clues** to inspect both attempts. The yellow circles show which observations decided the answer.

Each skill uses two distinct 12-hour windows outside its own race. The graphs are selected for readability, so the two checks can differ in difficulty. They are practice feedback. Solo answers stay in memory in this tab and never count towards a class report. Returning home clears them.

## Class pilot

[Open the teacher link](https://gecko-racing.harizkhairi116.workers.dev/#pilot) in a regular browser. Use with school and family permission. Choose **Open class**, share the room QR or join link with up to 40 players, then press **Start race** after the three warm-up questions. The join window lasts five minutes. The three races and three final questions have a separate five-minute timer. Allow a few minutes for optional feedback.

Choose **Keep for tomorrow**. Reopen the teacher link in the same browser. Offer the same join link on the next calendar day in the teacher’s time zone, recorded when the room opened. Only finishers who chose to save a temporary pass and start a replay in the same browser count, once per pass. A browser change or a declined pass misses a return. Opening a link alone does not count. Save the group report before midnight on replay day, then delete the room. These observations cannot establish a learning effect.

Classmates see animal names and points. The server stores hashed room tickets, quiz correctness, scores, progress, optional choices and a replay flag. No real names, emails or free text are requested. Teacher access and optional replay passes use local browser storage. Pilot rooms expire at the end of replay day and are purged on later Grand Prix creation. The teacher can delete the room sooner. Never share the teacher browser profile or its storage.


## Class Grand Prix

**On the projector** choose Classroom → Grand Prix. Select a source and the first 48-hour window. Open the lobby. The QR code and the eight characters are two ways to join. Up to 40 devices can join in the first five minutes. Each gets an animal name.

**On each player screen** answer three short graph questions. Wait for the teacher to start. When everyone is ready, the teacher presses Start race. A shared countdown opens three races with a five-minute time limit. Joining closes when the teacher starts. Lanes show sampled progress, updated every few seconds. Players can pause independently while the class clock continues.

**Score** up to 24 stars, 2 points for the launch decision and 6 for the finish question per race. The highest score among players who finish both checks and all three races wins. Equal scores share first. Reading the graph can make up for missed jumps.

**Check understanding** using different charts for the same skills before and after. Players locate a peak, compare endpoints and find the busiest hour. Each check uses 12 actual observations outside that skill's race window. Only players with both sets of answers enter the comparison. The teacher's **Save recap** file contains group counts, with no codes, nicknames or individual answers. Discuss the results, then choose **Close room → Delete room**. Like any short exercise with different questions, this cannot establish learning impact.

![Grand Prix board with three simulated racers](grandprix.png)

The recorded demo uses one teacher screen and three automated players in a test room. It shows the real classroom workflow with time condensed. Tests do not represent a school trial.

**On one device** use Classroom → Build a track. Try a mystery ride and discover the source after answering. Choose **Race Again** to start a fresh attempt. Choose **Race Recap** after a solo race to scrub your recorded progress over the price line and the volume bars. Look for the jumps, bumps and boost locations. In **2 players**, the first answer stays hidden until both racers have made their choice.

## Self-paced classroom cup

1. On a teacher screen choose **Classroom → Host a class**, pick the starting topic and create a room. Keep this tab open. Creation starts a five-minute timer.
2. Up to 40 devices can scan the QR code or type the code under **Join a class**. Each gets an animal nickname. Play at your own pace through the same five courses.
3. Read the class totals for each question. For example, if the class locates peaks but struggles with movement, race Frosty Peaks again and discuss why a bumpy line can end near its starting point.
4. **Save recap** downloads a local text file with group totals, a question about the topic with the lowest accuracy, and optional prompts for teacher feedback.
5. **Close room → Delete room** removes that room's records. After five minutes the board remains readable to the host for five more minutes. Expired records are inaccessible and purged on the next room creation.

[Printable teacher sheet](Gecko-Racing-Teacher.html) · [Five-minute pilot and feedback template](Pilot.md)

No account, wallet, trading, ads, real-money purchases or public ranking. The game asks for no names or email addresses. Progress, preferences and the best ghost stay in browser storage. Online rooms store the room code, hashed access tokens, seat numbers, timing, starting topic, answer correctness and star counts. Grand Prix also stores the selected price source, date offset, coarse race progress, points and two sets of three correctness bits. The teacher sees anonymous race progress and points alongside group totals. Individual check answers stay off the board. The lobby lasts up to five minutes. Access ends five minutes after the timer expires. Expired records are cleared on creation of the next room of that type. Classroom scores come from the browser and are for discussion, not formal assessment. The hosting provider handles ordinary web requests. QR codes are generated locally.

## What we built during Long Tail

The public [commit history](https://github.com/harizkhairi/gecko-racing/commits/main/) records the playable build and its expansion during the December 2026 hackathon.

- **14 December** — [The first race](https://github.com/harizkhairi/gecko-racing/commit/c21ec0e) turned SOL prices into a one-tap course with a peak question. [World Tour](https://github.com/harizkhairi/gecko-racing/commit/d80eb57) added classroom races. [Class Grand Prix](https://github.com/harizkhairi/gecko-racing/commit/38efe7d) paired warm-up and finish questions with replay.
- **15 December** — [Solo Grand Prix](https://github.com/harizkhairi/gecko-racing/commit/29243dd) brought the exercise to one device. [Race Hub](https://github.com/harizkhairi/gecko-racing/commit/2a25617) added hourly challenges, [Academy](https://github.com/harizkhairi/gecko-racing/commit/49dd045) added five lessons, and the [guided tour](https://github.com/harizkhairi/gecko-racing/commit/adfcd14) tied the race, pool comparison and scale puzzle together.

## Verify the first lap

The film and #tour use the same dated example, so judges can reproduce the answers below. Free play and #battle follow incoming readings. The guided tour uses the last 48 saved hours in [week.js](week.js). Each row holds a UTC timestamp in seconds, a USD price and the preceding hour’s pool volume in USD. You can reproduce the answer offline with Node.js from the repository root. This check reads the observations directly, independently of the race code.

```sh
node -e "const {WEEK,BONK}=require('./week.js'); const hours=WEEK.slice(-48); const peak=hours.reduce((a,b)=>b[1]>a[1]?b:a); console.log('SOL high',hours.indexOf(peak)+1,peak[1].toFixed(2)); for(const rows of [WEEK,BONK]) console.log('Boosts',[0,12,24,36].map(i=>{const v=rows.slice(-48).slice(i,i+12).map(r=>r[2]);return i+1+v.indexOf(Math.max(...v))}))"
```

| What to check | Expected result |
| --- | --- |
| Highest SOL price | Hour 27, $58.21 |
| Orca SOL/USDC boosts | Hours 10, 19, 25, 46 |
| Orca BONK/SOL boosts | Hours 10, 19, 25, 45 |

In [Compare pools](https://gecko-racing.harizkhairi116.workers.dev/#pools), the SOL price line stays fixed. Only the volume input changes. Open **Saved Solana data** to inspect the pool links and UTC range. [guide.js](guide.js) checks the timestamps and [courses.js](courses.js) picks the highest volume in each 12-hour block. Refreshing a rolling feed later can give a different time window.

### What has been tested

The test counts below describe automated checks. The classroom in the film uses test players. We have no measured classroom learning results yet. The [pilot plan](Pilot.md) explains how to try the lesson with a group and record what students could do before and after.

## How CoinGecko API is used

[Powered by CoinGecko API](https://www.coingecko.com/en/api). [SOL](https://api.coingecko.com/api/v3/coins/solana/market_chart?vs_currency=usd&days=7) and [BONK](https://api.coingecko.com/api/v3/coins/bonk/market_chart?vs_currency=usd&days=7) provide hourly USD observations. A race uses 48 observations. Each hourly price sets a road height. The shift in height follows the direction of the price change. The opening challenge compares two of these points. The finish question is computed from the track data, including both assets for Cosmic Circuit.

Teachers can also choose [Bitcoin](https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=7), [Ethereum](https://api.coingecko.com/api/v3/coins/ethereum/market_chart?vs_currency=usd&days=7) or [PAX Gold](https://api.coingecko.com/api/v3/coins/pax-gold/market_chart?vs_currency=usd&days=7). The three arrays in prix.js hold USD prices joined by exact timestamp to the 144 saved UTC hours in week.js. PAXG is tokenized gold. All players in a Grand Prix room use the same series. After the first window, the next two start 48 and 73 positions later, wrapping across the 97 available start positions.

## How Solana is used

The pool race holds all 48 CoinGecko SOL prices fixed. In `guide.js`, `boostCourse` checks timestamps and substitutes the chosen pool’s hourly dollars before building the road. Boost positions feed the same kart physics as World Tour. Total dollars are comparable across pools. Each bar chart uses its own vertical range, so compare the printed amounts. The guided tour uses a dated snapshot for repeatability.

GeckoTerminal supplies hourly USD volume from two **Solana** Orca pools, [SOL/USDC](https://www.geckoterminal.com/solana/pools/Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE) and [BONK/SOL](https://www.geckoterminal.com/solana/pools/5zpyutJu9ee6jFymDGoK7F6S5Kczqtc9FomP3ueKuyA9).

- `courses.js` pairs each price timestamp with the preceding completed trading hour. The saved file `week.js` has 144 consecutive, aligned readings per asset. The last reading is 14 December 2026 at 05:00 UTC.
- In a 48-point window, the lowest and highest prices set the vertical range. Smooth interpolation joins the original readings. Apparent steepness is relative to that course. Each 12-hour block puts a boost pad at its busiest hour. Grand Prix uses BONK/SOL activity for BONK and SOL/USDC activity for the other price lines. This is a separate Solana volume series, labelled in the course builder. A new pad never shortens a running boost. Ocean Rush gives the busiest hour overall a gold-topped pad with a 1.25-second boost instead of 0.82 seconds. Its recap marks all four selected bars. Larger changes affect weather effects.
- The home clock shows UTC to the second. Open it to see five USD prices and their source times. The game checks CoinGecko /simple/price every minute and the five price charts plus two Solana pools every five minutes while visible. It checks for overdue updates on return and retries on reconnect. If a quote is unavailable, the newest time-stamped point from its CoinGecko price chart can fill the gap. A green clock requires a quote less than five minutes old. The clock keeps running during outages.
- The Worker caches validated public observations. When a provider blocks server access, the browser can read the same public APIs directly. For direct chart requests, the browser keeps each validated price or volume series separately for 285 seconds, even across reloads. A missing feed triggers retries after 75, then 150, then 300 seconds while the page is visible. Reconnecting prompts an immediate check. Only a complete 144-hour window can replace the previous charts. Last known prices and saved tracks can be older during an outage. Races and exercises keep their starting readings. A room uses the newest complete window from the server or host browser. If neither has one, everyone gets the bundled example. The server checks the time range, alignment and values of host-supplied charts. It cannot independently authenticate the host’s observations. They stay scoped to that room and never enter the public feed.
- Daily cup checks both feeds for each asset, then locks 48 readings ending at midnight UTC. A validated pair is cached for the day on that device. Opening the offline game, starting while the check is pending or missing readings selects a dated, rotating course from the saved week. Compare scores on the same course. A race never changes after the start.

### Shared hourly courses

The Worker uses **GET /hour** on demand. The first load checks CoinGecko SOL prices and Orca SOL/USDC volume. Each 48-point window ends one complete hour behind the UTC changeover to allow for feed delays. A shared D1 row locks the first result for the slot. If either feed is missing, the browser checks both public feeds directly for those same 48 UTC hours. It caches successful readings locally. If this fails, a rotating course from the saved week remains playable. The game labels the source. Two devices can get different courses if only one has fresh data. Ghost links check the course fingerprint before racing. Browser results are never uploaded to the shared cache.

Hourly rotation visits Coconut Coast, Frosty Peaks and Ocean Rush, all using SOL in this mode. The service can initialize the current and previous hours. It serves existing records for up to 24 hours and prunes older slots when a new one is created. Ghosts using fresh hourly readings expire with the slot. Bundled ghosts use the saved dataset and need no slot lookup. The database stores only a UTC hour number and public market observations for these races.

## Language and music

Open the gear on the home screen or choose **Settings** at a pit stop. Choose from 53 regional settings for 25 communities, with 39 languages. Search by language, country or region code. The current choice and your previous choice come first. You can also use the arrow keys and Enter, or press Escape to cancel. Your browser sets the initial language. A link can request a locale, for example ?lang=ja-JP#tour or ?lang=ar-AE#pilot. English and Malay have hand-written copy. Other translations are beta, with machine-assisted drafts, manually edited controls and English fallback. Hausa, Igbo and Yoruba cover key controls only. The class link, join screen and guided tour also have a language shortcut. Settings are local to each browser. World and song names stay the same across languages.

Music starts after a gesture. Use the speaker to mute both channels, or adjust music and effects separately in Settings. There are 14 themes across the home screen, the courses and seven Giant Clash arenas. [music.js](music.js) plays the score with Web Audio, including percussion and layered melodies, entirely offline. No audio downloads or third-party music services are required.

## Art and accessibility

Pixel art, a small bitmap alphabet and six parallax landscapes are drawn in Canvas. Ocean Rush has a night sky, sweeping lighthouse beam, breaking surf, rain and intermittent forked lightning. Weather is drawn behind the racers. Reduced motion removes the falling rain and lightning. Sampling the road at the wheels sets the chassis angle. The 7 rotates with the body. The driver stays on the pixel grid, and the cape follows its attachment point. Reduced motion freezes decorative cycles and skips graph zooms. Sound is optional. Use P to pause, Space to jump, and number keys to answer.

## Run it yourself

Open `index.html` in a modern browser. The game runs without a network connection except for refreshes and multi-device rooms. Fonts and scripts are local. No package install or API key is required.

With Node.js 24 or newer, run these from the repository root.

```sh
node test.cjs
node minute.test.cjs
node rewards.test.cjs
node giants.test.cjs
node build.cjs
node preview.mjs
```

Visit http://127.0.0.1:4873/ and use two tabs to test a classroom. The local SQLite database resets when the preview stops. Use the public game for QR play across devices. The build creates `build/Gecko-Racing.html` and a self-contained Worker module in `build/worker.mjs`. To host rooms, bind a D1 database as `DB` and apply `0001_rooms.sql` then `0002_prix.sql` and `0003_hourly.sql`, followed by the three `0004`–`0006` pilot migrations, then 0007_market.sql, 0008_zone.sql and 0009_expiry.sql in order before serving the Worker. The demo and source links point to the public repository.

Tests cover all seven arena purchases, duplicate charges, saved unlocks, all 97 paired pool windows, replay seeking, 16 Academy cases, first-answer handling, ghost replay parity, malformed challenge inputs, hourly rollover and expiry, 1,455 warm-up and final graph pairs across the five sources, time alignment, incomplete observations, 582 course configurations, the 40-seat limit, teacher access, duplicate answers, synchronized launch, paired assessments, room expiry and deletion.


Built for Long Tail 2026, Consumer Apps, with Codex coding assistance. The kart, characters and scenery are drawn in Canvas. The seven featured Giant Clash characters are fan-art adaptations of supplied references. No affiliation or endorsement is implied. The demo uses recorded browser gameplay, a test classroom, animated graphs, original music and synthetic narration generated locally with Kokoro. Nunito, Luckiest Guy and Kazuhiko Arase's QR Code Generator include their licenses in this repository. Market data belongs to the respective providers.

## Hosting your own copy on Cloudflare

The game runs as a Worker with one D1 database. The built-in URL, classroom joins and online challenges use the current host. No ChatGPT subscription or OpenAI API key is required. The Workers Free plan has daily request and database limits. CoinGecko and Solana endpoints may throttle requests. Check the timestamps before treating data as current.

1. Run the tests and local preview above. Use a free Workers account with a workers.dev subdomain. Log in with the official Cloudflare CLI. The commands below use Wrangler 4.173.1.
2. On a **new** account only, create a new D1 database with `npx wrangler@4.173.1 d1 create gecko-racing --no-update-config`. For an existing deployment, reuse its database. Find its ID in the D1 dashboard.
3. Copy `wrangler.jsonc` to `wrangler.local.jsonc`. Replace the zero UUID in that local file with your database ID. Keep the binding name `DB`. Choose your own Worker name if you are hosting a separate copy. Update the offline fallback URL in `class.js` and links in the handouts for your host.
4. Apply pending migrations, then deploy. The configured build runs `node build.cjs` automatically.

```sh
npx wrangler@4.173.1 d1 migrations apply DB --remote --config wrangler.local.jsonc
npx wrangler@4.173.1 deploy --config wrangler.local.jsonc
```

Verify the published URL with `/#developer`, `/#tour` and `/#pilot`. Test a room on two devices and close it. Use `npx wrangler@4.173.1 logout` when finished. Keep credentials out of source control. Saves, sound settings and classroom passes belong to each browser origin and do not move automatically to a different host.
