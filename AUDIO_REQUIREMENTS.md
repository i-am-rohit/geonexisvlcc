# Geonexis — Audio Asset Requirements

The shipped `AudioManager` already fails silently when a file is missing (it catches the
`error` event and simply never plays), so the presentation runs cleanly with zero audio today.
Drop files into `/public/audio/` at the paths below and no code changes are needed.

## Background Music
**`background.mp3`** — 3–4 min, seamless loop, cinematic corporate/ambient, slow builds,
no vocals. Mood: confident, premium, understated — Apple-keynote adjacent, not epic-trailer.
Used continuously from "Enter Experience" through the closing scene; ducks to ~35% volume
whenever narration plays, restores after.

## Sound Effects (`/public/audio/`)
| File | Scene | Mood |
|---|---|---|
| `login.mp3` | Login | Soft authentication chime, <1s |
| `verification.mp3` | Face Verification | Short confirmation tone |
| `gps.mp3` | GPS Verification | Subtle digital ping |
| `beat-start.mp3` | Start Beat | Soft cinematic pulse |
| `route.mp3` | Journey to Retailer | Subtle motion texture |
| `visit-start.mp3` | Retail Visit | Check-in tone |
| `tick.mp3` | Timer | Very subtle digital tick, used sparingly |
| `transcript.mp3` | Audio → Transcript | Soft data-processing texture |
| `ai-insight.mp3` | AI Insights | Elegant intelligence chime |
| `achievement.mp3` | Beat Complete / Executive Score | Achievement tone |
| `top-performer.mp3` | Leaderboard | Subtle success rise |
| `advance.mp3` | Every scene change | Barely-audible whoosh, <200ms |

All SFX should sit well under the music bed — enhancing, never competing.

## Narration (`/public/audio/narration/scene-01.mp3` … `scene-35.mp3`)
One file per scene, matched 1:1 to the `notes` field on each scene in
`public/js/scenes.js` (these are the narration cues/copy points — write full VO copy
from them). If a narration file is absent, the app falls back to the browser
`SpeechSynthesisUtterance` API reading the same `notes` text. Background music ducks while
narration (file or speech) plays, then restores.

**Tone:** premium enterprise product showcase — measured, confident, no hard-sell. Think
Apple keynote narrator crossed with an enterprise SaaS demo voice. Avoid narrating on-screen
text verbatim; narration should add context the visuals don't already say.
