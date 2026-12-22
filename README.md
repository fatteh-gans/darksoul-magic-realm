# DarkSoul Magic Realm

A browser-based 3D fantasy magic sandbox prototype with camera-based hand tracking.

## Run
Deploy this repository to a static HTTPS host. Camera access requires HTTPS (or localhost).

## Controls
- Click or tap the 3D world to cast the selected element.
- Change Element cycles Fire, Ice, Dark, and Lightning.
- Enable Hand Tracking requests camera permission.
- Open palm: shield/aura feedback.
- Fist: recharge mana.
- Pointing gesture: cast a projectile.

## Stack
- Three.js
- MediaPipe Tasks Vision Hand Landmarker
- WebGL

## Status
Initial playable prototype. Advanced spell sequences, collision-based combat, world progression, and multiplayer are planned, not yet implemented.

## Progress update

The prototype now includes:
- Three.js 3D arena and elemental projectile effects.
- MediaPipe hand tracking with a separate gesture recognition module at `src/gesture-engine.js`.
- One-hand gestures: open palm, fist, pointing, and peace sign.
- Two-hand combinations: double open palm (domain aura), double fist (mana charging), and fist + point (charged spell).
- Keyboard movement with WASD/arrow keys and on-screen touch movement controls for mobile.

## Run it

Serve the repository over HTTPS (or localhost) and open the page. Camera access requires browser permission and HTTPS. GitHub Pages can host the static prototype once Pages is enabled in repository settings.

## Current limitations

This remains an early prototype: there is no full open world, enemy AI, collision-based combat, character progression, multiplayer, or save system yet. Two-hand gesture recognition is experimental and may need calibration for different cameras and lighting.

## Combat prototype update

The arena now spawns five hostile fantasy creatures. Projectiles can hit them, reduce their health, and defeat them. Defeating a creature restores 10 mana. Enemies pursue the player and can reduce player HP at close range. A new wave appears after all current enemies are defeated.

Elemental damage currently differs by selected element. This is a first combat pass; enemy animations, proper shield blocking, loot, and progression are still planned.

## Boss and progression update

- Every third wave now includes an ancient guardian boss with a larger model and a 420 HP health bar.
- Bosses deal heavier contact damage and award 150 XP plus 30 mana when defeated.
- Regular monsters award 25 XP and 10 mana.
- Player level increases every 100 × current-level XP; leveling restores HP and mana.
- Wave size increases gradually, up to nine regular enemies before boss encounters.

This is still a prototype progression loop. Player data is not yet saved between sessions, and boss combat uses contact attacks rather than a full telegraphed ability set.

## Local progression saves

The browser now stores player level, current XP, wave number, and total monster defeats in localStorage. Progress reloads automatically on the same browser and device. This is a local save only; it does not sync across devices or accounts. Clearing browser site data will erase it.

## Open world map update

The former circular arena has been replaced with a 520 × 520 procedural landscape:
- Rolling green terrain with distant atmospheric fog.
- Hundreds of stylized forest trees.
- A winding river and a traversable dirt road.
- An ancient castle landmark in the eastern highlands.
- Scattered magical crystal formations.
- Player movement bounds expanded to cover the world.

The map is generated in the browser with Three.js primitives; no external map assets are required. This is an early open-world layout, not yet a streamed world with interiors, quests, or region transitions.

## Small Magic-inspired sandbox pass

The project now adds an original interactive spell sandbox alongside the existing exploration prototype:
- Spellbook selector: Fire, Frost, Wind, Growth, Gravity, Time, and Cleave.
- Interactive wooden and stone practice props around the starting clearing.
- Fire damages and visually chars props; Frost freezes them; Wind pushes them; Gravity pulls them; Time toggles a pause state; Cleave damages nearby props; Growth creates a temporary plant effect.
- Hold Space to charge a sandbox spell, then release to cast with increased power.
- Right-click casts the selected sandbox spell on desktop.
- The spellbook can be opened from the HUD.

This is an original implementation inspired by the broad sandbox-magic concept, not a copy of Small Magic's assets or source. Current prop interactions are lightweight gameplay approximations, not a full rigid-body destruction or fluid/fire simulation. Hand tracking still uses the existing gesture recognizer and is not yet mapped to all seven sandbox spells.


## Gesture-to-spell sandbox update

- Pointing casts the currently selected sandbox spell.
- Holding a fist begins a charge; switching from fist to point releases a stronger cast.
- Peace sign cycles through the seven sandbox spells.
- Two open palms activate the arcane domain aura.
- Two fists channel mana.
- Two peace signs trigger a stronger Cleave.
- Mouse/touch taps raycast against visible practice props, so spells hit the object under the pointer; right-click is also supported on desktop.

## Expanded sandbox and world interaction pass

- Fixed literal escaped newline characters in the browser script that could prevent JavaScript parsing.
- Added a visible selected-spell indicator and a dedicated CAST button for touch screens.
- Improved frost duration and fire damage-over-time on practice props.
- Made spell-effect cleanup use frame delta time.
- Added a small village hub with six simple houses, a guide NPC, and a glowing ancient shrine.
- Added a starter exploration quest: speak to the guide with E, visit the shrine, then return to the guide to complete it and earn XP.
- Spawned a small practice enemy group so the combat HUD has actual targets.

Controls: WASD / arrow keys or touch pad to move, tap CAST or the world to use the selected sandbox spell, open Spellbook to select a spell, and press E near the guide/shrine to interact. Webcam hand tracking remains optional.

## Maximum gameplay pass (December 2026)

- Elemental spells now apply distinct status effects to enemies: Fire damage-over-time, Frost slow, Wind knockback, Gravity pull, Time freeze, Cleave burst damage, and Growth minor player healing.
- Spellbook targeting now uses the selected sandbox spell against enemies hit by the pointer ray.
- Quest progress (guide conversation, shrine awakening, completion) is stored with level, XP, wave, and kills in local browser storage.
- The starter quest can now be resumed after reloading the page.
- Existing desktop keyboard, mobile movement pad, tap casting, spellbook and optional webcam gesture controls remain available.

This remains a browser prototype using procedural geometry and lightweight status-effect approximations. It does not yet include network multiplayer, skeletal character animation, fully simulated fluids/fire propagation, destructible building meshes, or a complete hand-gesture animation rig.

## Mobile and progression completion pass

- Added a dedicated on-screen INTERACT control so the village quest can be played without a physical keyboard.
- CAST now aims through the screen center, matching the current camera view rather than automatically selecting the nearest practice prop.
- Save data now includes player position, HP, mana, and quest milestones in addition to level, XP, wave, and kills.
- Added periodic five-second autosaves while the realm is active.
- Insufficient mana now produces a clear status message instead of silently doing nothing.
- Player recovery after being overwhelmed returns the character to the village area.

The project is still a single-player browser prototype. The world uses procedural geometry, lightweight enemy AI and simplified spell physics. Multiplayer, skeletal animation, full fluid/fire simulation, and true destructible architecture remain outside this build.
