# ENCORE 623 — v0.1
Safari-first karaoke and vocal practice. Static PWA, no account, no backend, no paid dependencies. Import authorized audio/video and optional LRC lyrics; record microphone, download voice take, practice matching a target pitch. Local history, colors and singer rotation. Battle is currently a single-player pitch challenge; duet and party share one device. No commercial tracks are bundled or fetched. Scores are experimental and measure matching the target only. Imported media, lyrics and recordings are session-only; history stores metadata locally. HTTPS is required for microphone access on Safari. To deploy, publish repository root on GitHub Pages. 

## Instant-play classics (v0.4)

The Free classics / Ready to sing filter lists built-in, newly synthesized
instrumental arrangements of public-domain songs. They use simplified melodies
and accompaniment, selected historical verses, line-level timed lyrics, and a
count-in. Each title has its source linked on stage. Most are drawn from the
1923 revised *Golden Book of Favorite Songs* (Hall & McCreary); the exceptions
list the historic score in classics.js. No commercial recordings or protected
modern lyrics were used. The 476-title modern catalog is still metadata only;
users can import authorized recordings and lyrics manually. No paid API.

The MP3 files are pre-rendered from classics.js (renderClassicWav) for lightweight
Safari playback. The same classicTimeline function produces the lyric cues;
the audio and lyrics use the same clock. No audio is fetched from third-party
services.
