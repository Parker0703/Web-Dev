# Uninfluenced History Studio Kit

Everything learned so far about making the faceless short history and explainer videos:
- how the scripts are written
- how the videos are built
- every piece of feedback, turned into rules
- the tools and code that make it work

The videos are 9:16 MP4 files (1080×1920, 30 fps), built entirely in code. They are drawn on an HTML canvas, with a small WebGL engine for the 3D sets. Headless Chromium (Playwright) renders the frames, and ffmpeg joins them with the sound.

## What's in this zip

| Folder | What it is |
|---|---|
| `STUDIO_GUIDE.md` | This file: the full playbook. |
| `rules/CLAUDE.md` | The house rules, written as instructions for Claude. Drop it into a project so Claude follows them automatically. |
| `rules/SETUP.md` | How to set up a fresh machine: fonts, Playwright, ffmpeg, pocketsphinx. |
| `rules/StoryBit_Production_Handbook.pdf` | The long-form production handbook. |
| `scripts/` | Every voice script made so far, one per video. |
| `thumbnails_examples/` | Finished thumbnails, as a reference for the style. |
| `code/projects/storybit_c_template_zanzibar/` | The latest full, runnable StoryBit C project (Zanzibar, 1896), without the media. Copy it to start a new video. |
| `code/projects/storybit_b_genghis_system/` | StoryBit B code (sphere heads plus game UI), from the Genghis Khan "system" video. Reference only: the props and plates are not included. |
| `code/projects/explainer_3d_nuclear/` | 3D explainer code from the nuclear plant video: machines only, camera-move sequences, pipes and flows. Reference only: the plates are not included. |
| `code/projects/s4/` | The shared WebGL engine (`engine.js`, `sets4.js`). |
| `code/projects/tools/` | The audio aligners. |
| `code/assets/fonts/` | The Inter Display fonts used by captions and titles. |

---

## 1. The workflow (always in this order)

1. **Pick the topic.** If you offer options and the user says they'll choose, wait for their choice.
2. **Write the voice script** in one copy box.
   - It is read by the ElevenLabs voice "Henry – Deep, Professional and Soothing".
   - It usually runs 60–75 seconds.
3. **Wait for the MP3.** Never storyboard or build anything before the voice MP3 arrives.
   - If the user sends an MP3 without the text, write the script out from the audio (see §9.2).
   - Tell the user any word you're unsure of.
4. **Storyboard.**
   - Align the words to the audio and build every shot.
   - Render one still per shot and send numbered contact sheets.
   - For a brand-new setting, agree the look on 2–3 test frames first.
5. **Render** only after the user says "render" or approves the storyboard.
6. **Make the thumbnail** when asked. It is a separate JPG, never a frame in the video.
7. **Fixes.**
   - Change only what was asked.
   - Re-render only the affected 250-frame chunks, then join them back in.
   - Explain when a change really needs a full render. Captions, for example, are baked into every frame.
8. Apply every piece of feedback to all future videos automatically.

**Talking to the user:** they work from a phone, so keep replies short and plain. Send finished files and never paste code. When something takes a while, give a quick status line ("Rendering, ~15 min").

---

## 2. Writing scripts

### 2.1 Rules for every script
- **The first line is a hook** that gives only half the context and makes the viewer ask "wait, how?" or "why?". No slow setup.
- **Build-up** raises the stakes on that same question.
- **Re-hook every few seconds:** a twist, a reveal, a number or a mini-question.
- **Save the payoff for the very end.** It answers the question, teaches something, and lands with emotion.
- **Tone:** raw, casual, a bit funny, short sentences, fast.
- **Every fact must be true and checked.** Fix myths and tell the user what was changed.
- **`[pause]` markers** (lowercase, square brackets) are the only brackets allowed.
- **No timer line** and no countdown. Never write "Give me 60 seconds…".
- No "Follow for more". End on a strong closing line.
- **If the user sends their own script, keep it word for word.** Only the opening line may change.
- Before sending, check:
  - the question is in line 1
  - there's a re-hook every few seconds
  - there are no slow patches
  - the real answer is at the end

### 2.2 Script types

**History story (default).** Hook on the strangest fact, then who, when and where, then the escalation, then the twist, then a closing line that lands.
- Example: "What if an entire country went to war and lost before you could finish your lunch?" (`scripts/zan.txt`)
- Example: "In 1976, America sent B-52 bombers… to cut down one tree." (`scripts/dmz.txt`)

**"What if…" videos.**
- Open with "What if you…" and keep the "you" framing throughout.
- Superpower what-ifs are pure fantasy.

**System / LitRPG videos** (`scripts/gk.txt`).
- A real historical figure gets a game "System".
- Introduce the rules right after the hook: XP, stats, quests, titles, class change.
- The user rejected a plain "level 1, level 2" stage structure. They want a real game-system story, where quests and rewards come out of the actual history.
- End with the twist: "The real Genghis Khan never had a system."

**3D explainers ("how does X work")** (`scripts/nuke.txt`).
- No people: machines and objects only, mostly 3D.
- Use the "build it yourself" chain:
  1. Start from the naive version: "Dig a hole and dump in uranium… nothing."
  2. Each "But… / So you…" fixes the last problem and adds one real part of the machine.
- Never say "Step one" or "Step two". The user hated that.
- Second person, funny, punchy.
- Put one big real number near the end (one pellet = one ton of coal).
- Last line: "Congratulations, you built a …".
- About 65–75 seconds at most.

### 2.3 Fact-check notes from past videos
- **Zanzibar:** it was already a British protectorate from 1890, so "lost its independence" stretches it. The war ran about 38 minutes (9:02 to 9:40 am, 27 August 1896).
- **Harrison Okene:** the water was cold, not freezing. Rescue came after about 60 hours.
- **Nuclear:** the cooling tower plume is water vapour, not smoke. The control rods absorb neutrons. Water is the moderator.

---

## 3. Visual direction (all the feedback, as rules)

### Story and camera
- **Animations must tell the story visually.** Show the event happening; don't just put text or icons on a building.
  - Iceland: the "money signs on a building" shot was rejected and replaced with a borrowing scene.
- **Scenes must be cinematic:**
  - real framing
  - close-ups and push-ins
  - low-angle 85 mm shots
  - pans that follow the action
  - handheld shake only in chaos
- **Show deaths with dignity and storytelling.** Never repeat the same symbol, like hats on the ground, every time.
- **Camera moves must be smooth.** For true 3D moves, use 30 fps frame sequences with no jitter. The user called one version "slow and jaggedy".

### Characters
- **Faces always stay clear** of the caption band and of any titles, stamps or props.
- **Arms come out of the shoulders and hang naturally.**
  - Only one arm does an action; the other stays relaxed.
  - No deformed arms.
- **Direction of motion must match facing.**
  - DMZ: trucks arrived reversing.
  - Musa: walked backwards.
  - Zanzibar: Khalid ran backwards.
  - Always test the walk or run facing first. In this engine, `f:1` faces screen-right and `f:-1` faces screen-left.
- **Characters stay 2D.** They stand on the 3D plates with:
  - contact shadows
  - matching light
  - objects in front of them redrawn over them
  - perspective scale
- **Faces:** use a full expression (eyes, brow and mouth). Front view by default; 3/4 only for an action.
- **Make historical figures look like themselves.** Genghis needed a proper Mongol hat, braids and moustache.

### Props and sets
- **Props must be detailed and realistic.**
  - Phones, bulbs, wires and chainsaws all needed redraws.
  - Pipes must actually connect.
- **Animals and objects are drawn well.** The rats in the Genghis video had to be redrawn.
- **Use real-world scale.** A 30 m tugboat is too wide for a 9:16 frame, so pull the camera back.
- **Things never just pop in.** They enter from a door, from the side, or over a hill.
- **Small actions must read clearly.** The sandwich has to show real bites with scalloped edges and crumbs.
- **Keep the 2.5D ink line work** (outlines) on the 3D objects.

### Overlays
- Use symbols and graphics more than word stamps.
- Never duplicate the caption with a big title at the same moment. The nuclear intro had its text twice.
- Floating "+XP" labels must not overlap each other or the text before them.

---

## 4. Captions (house style)
- Word-by-word, synced to the MP3 (`cap2.js`).
- **Position:**
  - lower-middle, centred at about y=1500 in the newest videos (the user asked for "lower and smaller" twice)
  - about 68 px font
  - max width 840 px
- **Chunks** are 1–5 words on one line, heavy all-caps, white with a thick black outline and a soft shadow.
- **The spoken word is yellow** (#ffd23f) with a small pop. A few key words are also yellow (set them in `KEY`).
- Never use red in captions.
- Keep faces and key action out of the caption band.

## 5. Sound
- The voice is always on top.
- Music and effects are side-chain ducked under the voice. Effects stay subtle.
- **No constant background noise bed.**
- Final mix is −14 LUFS with true peak around −1.5 dB (`mix_*.sh`).
- **END = last word + 3 seconds or more.**
  - Music and picture keep going after the voice.
  - Both fade out together over the last ~1.7 s.
  - Every video fades to black.
- Effects are synthesised in numpy (`sfx_*.py`): booms, cannons, splashes, ticks, chimes, whooshes, creaks and so on. Each one is keyed to word times with `W('word', approx_time)`.

## 6. Thumbnails
- 1080×1920 JPG, delivered separately.
- **Big bold title:**
  - white, with red or gold key words
  - thick dark outline and soft shadow
  - a small gold kicker line on top (place and year)
- One strong scene from the video, with the main character's face clear of the text.
- No bands, no lens flare, no logo.
- Never claim something the video doesn't show.
- Examples are in `thumbnails_examples/`. The code is in `cov_*.js` and `cov_run_*.js`.

## 7. Art styles (only these three)

| Style | Look | Base |
|---|---|---|
| **StoryBit A** | Flat look | `jr` |
| **StoryBit B** | Grey sphere heads with a coloured offset outline, canvas-drawn lit sets, game UI (system windows) | `np`, `gk` |
| **StoryBit C** (default) | 2D characters with thick outlines and cel shadows on 3D-rendered background plates | `ko`, newest = the template in this kit |

---

## 8. Past videos and what each taught us

| Video | Key lessons |
|---|---|
| **DMZ tree (1976)** | Scenes must be cinematic. Don't repeat death symbols. Trucks must drive forward. Chainsaw redrawn in detail. Thumbnail needs a better view. |
| **Mansa Musa** | Fix only the frames the user names. The walk direction was backwards. Gift-giving must actually show a hand-over. |
| **Genghis Khan "System"** | A real game-system story, not stages. Make him look like Genghis. Better rats. Arrows come from his bow. +XP labels must not overlap. Subtitles smaller and lower. Speed matters: explain long waits. |
| **Iceland 2008** | Subtitles lower so they never cover faces. Storytelling over symbols (the borrowing scene). |
| **Nuclear explainer** | No "step one". Build-it-yourself script. Uranium glows. Pipes connect. Smooth 30 fps camera moves. Detailed phone, bulb and wires. Animated melt. No duplicate title text. |
| **Harrison Okene** | Script written out from audio. Divers' faces visible through dome helmets. Air-pocket water line drawn over characters. Torch reveal. |
| **Zanzibar 1896** | Run direction must match facing. Detailed sandwich bites. Ruins must be visible. Map zoom with a real coastline. Clock-tower sweep for "38 minutes". |

---

## 9. Technical pipeline (StoryBit C template)

### 9.1 New project
```
cp -r storybit_c_template_zanzibar ../projects/<slug>
cd ../projects/<slug>
ffmpeg -i voice.mp3 -ac 1 -ar 16000 voice16.wav
ffmpeg -i voice.mp3 -ac 1 -ar 22050 voice22.wav
```
- `script.txt`: one sentence per line, exactly the spoken words.

### 9.2 No script text? Write it out from the audio
- Use pocketsphinx with the language model. Split on silences and decode each segment (see the session code). This gives a rough guess.
- Clean it up into real sentences, then confirm with forced alignment.
- To choose between two possible words, compare alignment scores (for example "lunch" against "watch").

### 9.3 Align
```
python3 full_align.py
```
- This writes `words.json` and `data.js`, with `END` = last word + 3.4 s.
- Unknown words need an `add_word` pronunciation in `full_align.py`, for example `('barghash','B AA R G AE SH')`.
- Numbers need an entry in `NUM` in `ps_align.py`, for example `'1896':'eighteen ninety six'`.
- The output must say `N N True` (every token matched).

### 9.4 3D sets (plates)
- **Write the set:** put it in `sets_<slug>.js`. Use `buildX()` with `Geo`, `BX`, `G.cyl`, `G.sphere`, `G.lathe`, `vLoft` and `palm`/`house`.
- **Register lights and the set:**
  - `LIGHT5.<mood>` for the lighting
  - add the builder to `getSet`
  - add a camera row: `PL.push([id, set, mood, eye, target, fov])`
- **Add the mood colours** to `bb_post.js`: `MOOD.<mood>=[rim,amb]`.
- **Load the file** in `plate.html` with a `<script>` tag.
- **Render the plates:**
  ```
  node plates_run.js id1 id2 …
  ```
  This writes `plates/*.jpg` and `plates.js`.

### 9.5 Characters and shots
- **Characters** go in `<slug>_chars.js`:
  ```
  KIND2.name = Object.assign(mkK({coat, trim, skin, pants}), {hair4, hat2, hatCol, beardD, mst, …})
  ```
  - Custom hats are added by wrapping `hatDraw`.
- **Shots** go in `<slug>_shots.js`: one function per voice line, `XZ.key=(c,t,u,d)=>{…}`.
  - Start each shot with `camAt(c, plateId, worldTarget, zoom, opts)`.
  - Draw in plate space, then call `c.restore()`.
  - Finish with grading and overlays.
  - `who(c, kind, [x,y,z], F(eyes, brow, mouth, {seed, f, view:'3q', walk:1/run:1, ph, abs:{x,y,s}, hf, hb}))`
  - Eyes, brows and mouths must come from the allowed lists (see `EYES`/`BROWS`/`MOUTHS` in `musa_base.js`).
  - `pp([x,y,z])` projects a world point to plate pixels.
- **Timing helpers:**
  - `LT(i)` = start of line i
  - `TW('word')` = first time that word is spoken
  - `WT(i,k)` = word k of line i (use it for repeated words)
- **Shot list:** `XSEQ = [['key', LT(i)-0.1], …]`.
- **Load the files** in `index.html` (replace the previous project's chars/shots files).

### 9.6 Stills, sound and render
- **Stills and contact sheets:**
  ```
  node stills.js 3 9 12 …                       # writes st/*.jpg
  python3 sheet.py st out_prefix                # numbered sheets (helper from the session)
  ```
- **Sound:**
  ```
  python3 sfx_<slug>.py && bash mix_<slug>.sh   # writes mix.wav
  ```
  - Set `END` in the sfx script and the durations in the mix script.
- **Render:**
  ```
  bash work.sh 1 & bash work.sh 2 & bash work.sh 3 & bash work.sh 4 & wait
  ```
  This renders 250-frame chunks (`ch_*.mp4`) and can be resumed.
- **Join and add sound:**
  ```
  ls ch_*.mp4 | sed "s/.*/file '&'/" > cl.txt
  ffmpeg -f concat -safe 0 -i cl.txt -c copy vid.mp4
  ffmpeg -i vid.mp4 -i mix.wav -c:v copy -c:a aac -b:a 192k -shortest out/<name>.mp4
  ```
- **Partial fix:** delete `ch_<start>.*` and `lk_<start>` for the affected chunks, run `work.sh` again, then join again.
- **Thumbnail:**
  ```
  node cov_run_<slug>.js                        # writes out/thumbnail.jpg
  ```

### 9.7 Common bugs and fixes
- **`Identifier 'x' has already been declared`:** a helper name clashes with an engine file (for example `eio`). Rename it or delete your copy.
- **Render waits for READY forever:** `plates.js` lists a plate image that doesn't exist. Remove it, or load images with `onerror` tolerance.
- **Black holes in a drawing:** `destination-out` erased the main canvas. Do the cutting on an offscreen canvas, then draw it in.
- **Character invisible:** they're behind the camera or on the sea or off the ground. Check `pp(pos).w`, or place them with `abs:{x,y,s}` over a blurred plate.
- **Moving backwards:** wrong `f`. `f:1` faces right, `f:-1` faces left.
- **Leftover duplicate lines after edits** cause syntax errors. Run `node --check file.js` every time.

---

## 10. Asking Claude to make the next video
Paste `rules/CLAUDE.md` into the project and say:

> "New video: <topic>. Write the script (history story / what-if / system / 3D explainer). Follow the Studio Guide."

Then send the MP3, review the storyboard, and say "render". Ask for the thumbnail at the end.
