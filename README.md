# EconPrep

Economics study app for CUET PG, UGC NET, and CUET UG. The CUET PG flashcards follow the supplied COQP10 syllabus and include at least two starter cards for each of its 87 topics. The app also includes question practice, notes, mind maps, infographics, and progress tracking.

Study Notes accepts saved HTML pages, MHTML archives, and RAR archives containing an HTML page and its assets (up to 25 MB). Imports stay in browser storage.

Public website: [EconPrep](https://econprep.mr-shailender-mehto.chatgpt.site)

## Run locally

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open <http://localhost:3000>. To check the source, run `npm test` and `npm run typecheck`.

Generated `.next` files, installed dependencies, and user uploads are excluded from Git. They are recreated locally when needed. Flashcard edits and progress are stored in the browser, so exporting a backup before changing devices or site addresses is recommended.
