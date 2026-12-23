# Daily eFootball video: how to make one

One vertical 1080x1920, 30 fps video of 20 to 30 seconds with one eFootball fact. Files in `work/` are not committed.

## Setup
`npm ci`, then `mkdir -p work && cp kit/example/* work/`. Python needs numpy, scipy and playwright; ffmpeg must be present.

## Script (simple Gulf Arabic, five short voice clips)
1. Hook, about 3 s: a surprising claim or question. The first frame already shows its text.
2. The fact. 3. An example shown on the pitch. 4. What the player should do.
5. Always close with: «كل يوم فيديو عن إيفوتبول. تابعنا، ولا تفوتك معلومة باكر!»

Voice: Speko `audio_synthesize`, provider munsit, voice `6kCUvBQ5HWhI7va8QFsQ9NSf`, language ar. One call per clip.
Trim each into `work/s1.wav`...: `ffmpeg -i IN -af "silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,aresample=48000" -ac 1 work/s1.wav`
Transcribe each clip (`audio_transcribe`, language ar) to check the words. Find pauses with ffmpeg `silencedetect=-36dB:d=0.07` and time the pictures to them.

## Pictures
`work/scenes.js` defines `S` (scene starts), `END` and `sc` (one function per scene, t in seconds from its start).
`kit/helpers.js` has the drawing tools: turf, pitch, disc, ball, arrow, tag, jersey, lab, badge, T (text), B (box). See `kit/example/scenes.js`.
Design new scenes for each fact; do not just swap the words. Keep text between y=230 and y=1540 and inside x=90 to x=990.
Colours: yellow Y for the good or attack side, blue BL for defence, red R for a mistake.
No club badges, game logos, screenshots, real players' faces or real player cards. Label invented numbers «مثال».

## Build
`work/timeline.json`: end, bpm, voice clips with start times, whoosh, hits, pops, and `cuts` (render pieces; start at 0, finish at end, each on a scene start).
1. `python3 kit/film.py still 0 3 7 ...` writes stills to `work/`. Look at them and fix overlaps before rendering.
2. `python3 kit/audio.py`
3. `python3 kit/film.py go 0 & python3 kit/film.py go 1 & wait`
4. Join `work/part*.mp4` with ffmpeg concat `-c copy` and add `work/a.m4a` (`-map 0:v -map 1:a -c copy -movflags +faststart`).
5. Save as `videos/YYYY-MM-DD.mp4`.

`published.json` lists every fact already used, so that none repeats.
