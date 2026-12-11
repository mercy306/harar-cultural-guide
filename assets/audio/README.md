# Real voice recordings

This folder holds the **real human voice** files that ship with the app.

## How to add them

1. Open the app → **Language** → **🎙️ OPEN VOICE STUDIO**.
2. Choose the language, then record each phrase with a native speaker.
3. Press **⬇ DOWNLOAD PACK** — you get `harar-voice-pack.json`.
4. In the project folder run:

   ```bash
   npm run import-voices -- "C:\path\to\harar-voice-pack.json"
   ```

5. Rebuild/restart the app.

The import script copies the audio into this folder and regenerates
`audio/manifest.js`, so every visitor hears the real recording instead of the
AI fallback.

## Naming

Files written by the import script are named
`voice-0001-harari-<phrase>.webm`. Do not rename them by hand — either re-run
the import or update `audio/manifest.js` as well.

## Licensing

Only bundle audio you have the right to distribute. Recordings made in the
Voice Studio belong to whoever recorded them; get their permission before
shipping the app publicly. If you add public recordings (e.g. Wikimedia
Commons), note the author and license next to the file.
