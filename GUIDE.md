# Daily eFootball video: how to make one

One vertical 1080x1920, 30 fps video of 20 to 30 seconds with one eFootball fact. Files in `work/` are not committed.

## Style (the owner chose this on 26 December 2026)
Fast countdown with funny scenes, as in `kit/example-top5` («5 مهارات تخوّف أي دفاع»). It replaces the calmer «معلومة اليوم» look of `kit/example`.
- Hook, then 3 to 5 quick items counted down to number 1 (about 4 s each), then a big payoff such as «جووووول!», then the closing.
- Each item has its own background colour (`rays`), a rank badge, its name, one small animated scene with a joke (sleepy striker, shocked keeper), and a caption of 2 to 4 words timed to the voice.
- The items must all serve one topic and each must be checked in two sources. If the order is an opinion, write «ترتيبنا» on screen. Do not force a ranking on a topic that has none: count tips or steps instead.
- Vary topic, scenes and jokes each day; do not repeat the example's scenes.

## Setup
`npm ci`, then `mkdir -p work && cp kit/example-top5/* work/`. Python needs numpy, scipy and playwright; ffmpeg must be present.

## Script (simple Gulf Arabic, one short voice clip per scene)
1. Hook, about 3 s: a surprising claim or question. The first frame already shows its text.
2. The countdown items, each with a short example or what to do. 3. The payoff. 4. A question for the comments.
5. Always close with: «كل يوم فيديو عن إيفوتبول. تابعنا، ولا تفوتك معلومة باكر!»

Voice: Speko `audio_synthesize`, provider munsit, voice `6kCUvBQ5HWhI7va8QFsQ9NSf`, language ar. One call per clip.
Trim each into `work/s1.wav`...: `ffmpeg -i IN -af "silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,aresample=48000" -ac 1 work/s1.wav`
Transcribe each clip (`audio_transcribe`, language ar) to check the words. Find pauses with ffmpeg `silencedetect=-36dB:d=0.07` and time the pictures to them.

## Pictures
`work/scenes.js` defines `S` (scene starts), `END` and `sc` (one function per scene, t in seconds from its start).
`kit/helpers.js` has the drawing tools: turf, pitch, disc, ball, arrow, tag, jersey, lab, badge, T (text), B (box). See `kit/example/scenes.js`, and `kit/example-top5/scenes.js` for man, keeper, bl (ball), goal, stage, rays, head and cap.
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
