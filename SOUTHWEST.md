# Little Yunnan and Little Chengdu

The pre-expansion checkpoint is 11ac524 (backup/pre-yunchuan). The release replaces the western UFO and gravity activities, preserves existing records and does not migrate player IDs or database tables.

## Portable boundaries

- southwest.json maps each stable activity ID to English title, verb, world X, world Z and optional duration in seconds. build.cjs embeds this manifest into the existing Three.js bundle. service/world.mjs imports the same manifest. Keep the manifest and renderer on the same release.
- southwest.js builds the low-poly environment on demand, batches static geometry, and creates a temporary rig for each participating actor. movement.js owns navigation cells and the frame lifecycle. shared.js hydrates server snapshots. Regions 13 and 14 use actual renderer screenshots. The navigation map and Explorer share the same destinations.
- For an iOS client, keep the original web session boundary and use the existing authenticated arena transport. Never embed player links or service secrets in an app. A future native renderer can use the same positions, elapsed server time, item IDs and seat slots. The DOM, WebGL, Web Audio, pointer events and viewport controls will need a WKWebView or native adapters. No native target is shipped.
- Arena play, leave and hunt interact use the authenticated caller. Seats have individual at/until instants in milliseconds. Completed opera sessions award claims for sw-16 through sw-21 then sw-22. Claims are unique per player and item. The shop excludes masks. The two hunts use the existing rolling 24-hour gameCoin ledger. Mahjong is a tile-pair activity without wagering.
- Free goods are sw-0 through sw-15 and bouquet sw-23. The player keeps them through existing claim and outfit records. Do not reuse these item IDs. Both shops filter on sw because earlier catalog groups share numeric shop codes.
- Run node build.cjs with the existing esbuild and three dependencies, then node --test service/*.test.mjs. Deploy the Worker with --keep-vars before updating Pages. Roll back the frontend and Worker together if needed. Do not roll back D1 player data. A pre-expansion client cannot display new items.
- QA used isolated accounts in desktop and mobile Chrome emulation. Recheck physical iOS GPU load, complex costume clipping, pet placement and simultaneous peak rider counts before native packaging.

## China Coin Shop
The treasureCN entrance at (-257,43) opens the separate China Exclusive stock. china-0 through china-19 use server catalog prices and existing transactional wallet and claim records. The cloud slot hosts three alternative animated mounts. china-coin.js supplies the palace and avatar rigs. Existing performance and opera rewards are not in this stock.

The server settles timed rides, tea breaks, hotpots, panda feeding and opera on their individual deadlines. Both skyway directions share skywayCN. Each hunt awards on the third unique find. Mahjong validates all six pairs before settlement. Shops, walking and sightseeing stops have no completion reward. Reuse gameCoin and server timestamps for the rolling 24-hour limit. Cross-device clients should read the private cnReward receipt and display next in Bangkok time.
