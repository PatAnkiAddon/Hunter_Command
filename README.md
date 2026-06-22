# Hunter Command

A mobile-friendly Solo Leveling-inspired productivity RPG built with plain HTML, CSS, and JavaScript. It is designed to be hosted online and opened from a phone browser with no app download required.

## Open On Your Phone

To use this on your phone anywhere with no download, deploy this folder to a static website host and open the hosted HTTPS URL in your phone browser.

Good simple options:

- Netlify
- Vercel
- Cloudflare Pages
- GitHub Pages

Fastest manual option:

1. Go to Netlify Drop.
2. Upload the deployment zip or drag this full folder into the page.
3. Open the Netlify URL on your phone.
4. Add that page to your phone home screen.

Upload or deploy the contents of this folder, not the parent folder:

```text
solo-leveling-productivity-rpg-v1/
```

The site entry file is:

```text
index.html
```

The included `manifest.webmanifest` and mobile metadata make the site friendlier as a phone home-screen shortcut.

## Local Preview

For a temporary preview on this computer, serve this folder with any static file server.

Example:

```sh
python3 -m http.server 5173
```

Then open:

```text
http://localhost:5173
```

If your phone is on the same Wi-Fi, use this computer's local network address instead of `localhost`.

## Saving

Version 1 saves data permanently in the browser using `localStorage`.

That means:

- Refreshing does not reset progress
- Closing and reopening the site on the same phone does not reset progress
- Data is stored per browser/device
- Account login and cross-device cloud sync are not included in Version 1

## Current Build Includes

- Dashboard with hunter name, level, XP bar, coins, gems, streak, and daily quest tracker
- Character catalog in `character-catalog.js`
- Seer character idle animation frames in `assets/characters/seer/idle/`
- Home screen character display that is separate from level progression
- Hero Store with a small rarity-weighted rotating selection instead of the full catalog
- Hero Summon for summon-only characters
- Hidden hero contracts that unlock characters when specific tasks are completed
- Characters screen for equipping only owned heroes
- Hunter level-up visual treatment with purple glow, floating text, particles, and level-based aura tiers
- Animated hunter license dashboard with rank badge, equipped title, and glowing command styling
- Daily quests for Anki, UWorld, and Exercise
- Custom quests with category, difficulty, repeat mode, custom XP, custom coins, and reward scaling
- Real-life Reward Shop with customizable rewards, purchase confirmation, and usage history
- XP, leveling, milestone rewards, level-up reward, and glow popup feedback
- Characters screen for owned hero selection
- Weekly Boss with HP and quest damage
- Weekly Boss visual catalog in `boss-catalog.js`; only the active weekly boss is displayed
- Achievements and unlockable titles
- Hunter ranks based on level, quests, streak, and boss defeats
- Stats / Hall of Records
- Hunter Journal with automatic logs and a daily reflection
- Emergency Mode for a reduced-reward minimum viable day
- Daily loot chest after all daily quests are complete
- Settings for hunter name, reset, export, and import
- Permanent browser save using `localStorage`
- Daily reset that only resets daily quest progress/completion
- Daily custom quests reset once per day without resetting one-time quests or rewards
- Real-time daily reset checks while the app is open, so daily quests refresh after midnight without needing a manual refresh
- The Fantasy Store has been removed; progression now comes from quests, XP, coins, streaks, ranks, achievements, and character unlocks
- Character Customization has been removed; displayed heroes are controlled by owned character selection
- Lightweight CSS reward popups, floating XP/coin/damage text, rarity glows, boss aura, and daily chest glow
- Reduced animations toggle in Settings
- Silent sound hook structure for future optional effects, with no sound files included

## Asset Plan

The egg, pet, profile-frame, fantasy-store, and character-customization ideas have been removed. The app now keeps a character catalog system for uploaded hero sprites.

Future character sheets can be added by placing their frames under `assets/characters/` and adding a new entry to `character-catalog.js`. Set `acquisition` to `store`, `summon`, or `hidden` depending on how the hero should be unlocked.

## Future Features Not Built Yet

- Random events
- Mystery merchant
- Collection log screen
- Cloud sync/login
- Prestige and Monarch crystals

## Current Art Direction

Future visual work should build around the character catalog first. Eggs, pets, profile frames, fantasy-store cosmetics, and character customization are intentionally not part of the current build.
