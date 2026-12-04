# A Chapter I'll Always Keep

A personal memory-book website made with HTML, CSS, and plain JavaScript.

## Open in VS Code
1. Unzip the folder.
2. Open VS Code → File → Open Folder → choose `A-Chapter-Ill-Always-Keep`.

## Run locally
1. Install the **Live Server** extension (Extensions icon → search "Live Server" → Install).
2. Right-click `index.html` → **Open with Live Server**.
3. The browser opens. Saving a file refreshes the page automatically.

## Change text
Open `content.js`, edit the text inside the "quotes", save.

## Add photos
Copy the picture into `assets/images/chapter-X/`, then add a line in that chapter's `photos` list in `content.js`.

## Add music
Copy the audio file (only music you have permission to use) into `assets/music/`, then write its path in `content.js`.

## Deploy (Netlify)
1. Go to https://app.netlify.com/drop
2. Drag the whole project folder onto the page.
3. Netlify gives you a public link to share.

## Placeholder photos
Every chapter currently shows 3 temporary `.svg` placeholder photos. To use your real ones:
1. Copy your photo into the chapter folder (e.g. `assets/images/chapter-1/`).
2. In `content.js`, change that photo's `src` (for example `photo-1.svg` → `my-photo.jpg`) and its `caption`.
3. Delete any placeholder blocks you don't need. Delete the whole list to hide a gallery.

## Music
Chapters have `song: ""` (no song button). The background music path is `assets/music/background.mp3`; until you add that file, the music button simply stays hidden.

## Videos (Chapter 4)
Put 3 short `.mp4` clips (10-20 seconds, ideally under 15 MB each) in `assets/videos/chapter-4/` named `video-1.mp4`, `video-2.mp4`, `video-3.mp4` (or change the names in `content.js`). Until then, three "Video not available yet" cards show. When a video plays, the background music pauses and resumes afterwards.

## Themes
Each chapter has a `theme:` line in `content.js` (colors, paper pattern and falling decoration). Options: default, start, calls, sweet, booth, dream, autumn, grateful, farewell.

## Music box (epilogue)
In `content.js` -> `epilogue.musicBox`: `label` is the words above the box, `disc` is the picture on the spinning disc (replace `assets/images/epilogue/disc.svg` with your photo), and `song` is the audio file.

## Icons
Each chapter has an `icons: [...]` list (clock, hourglass, camera, plane, heart, ...). The full list of names is in the comments at the top of `content.js`.
