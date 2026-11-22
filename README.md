<h1 align="center">KALK Studio</h1>

<p align="center">A premium studio website in the <b>Brutalist Raw</b> direction, generated with <a href="https://github.com/mdashfaqh14/site-director">Site Director</a>.<br/>KALK is a fictional studio; every project, client and poster on the site is invented.</p>

<p align="center"><a href="https://mdashfaqh14.github.io/kalk-studio/"><img src="assets/kalk.gif" alt="KALK Studio: a wall of posters being thrown around a yellow grid board" width="100%"></a></p>

<p align="center"><a href="https://mdashfaqh14.github.io/kalk-studio/"><b>Live site</b></a> · <a href="assets/kalk-tour.mp4">Full 38s tour (MP4)</a></p>

## What's inside

- **The Wall:** 12 project posters, drawn in code, that you can grab, throw and stack. Click one to open the project; arrow keys flip through them.
- **Stretching wordmark:** the KALK letters change width (Archivo's 62–125% width axis) as the cursor passes, in hard steps.
- **Crosshair cursor** with live coordinates, and a status bar with the studio's local time.
- **Project index** whose rows invert on hover while the poster follows the cursor.
- Services table, marquee band, and a giant email that copies itself.
- Works on phones (tap-to-open poster grid), keyboard accessible, respects reduced motion (with an opt-in toggle).

## Run it

`index.html` is a single self-contained file. Open it in a browser, or publish it with GitHub Pages (Settings → Pages → deploy from branch `main`, folder `/`).

To edit:

```bash
npm install
npm run dev      # edit files in src/
npm run build    # rebuilds index.html at the repo root
```

## Files

- `src/`: page source (`index.html`, `style.css`, `main.js`, `posters.js` for the poster generator)
- `src/lib/site-director/`: the Site Director recipes this site uses
- `BRIEF.md`: the creative brief the skill wrote
- `.site-director/history.json`: anti-repetition fingerprints, so the next site won't look like this one

MIT licensed. Fonts: Archivo and IBM Plex Mono (SIL Open Font License).
