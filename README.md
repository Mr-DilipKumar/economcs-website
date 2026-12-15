# EconPrep

Economics study app for CUET PG, UGC NET, and CUET UG. The CUET PG flashcards follow the supplied COQP10 syllabus and include at least two starter cards for each of its 87 topics. The app also includes question practice, PDF and JSON notes, mind maps, and progress tracking.

Public website: [EconPrep](https://econprep.mr-shailender-mehto.chatgpt.site)

GitHub Pages: [EconPrep static edition](https://mr-dilipkumar.github.io/economcs-website/). The Pages workflow builds on each push to `main`. PDF and JSON notes use browser storage there; GitHub Pages does not run the server upload API.

## Run locally

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open <http://localhost:3000>. To check the source, run `npm test` and `npm run typecheck`.

Generated `.next` files, installed dependencies, and user uploads are excluded from Git. They are recreated locally when needed. Flashcard edits and progress are stored in the browser, so exporting a backup before changing devices or site addresses is recommended.
