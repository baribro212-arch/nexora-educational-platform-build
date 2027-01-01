# NEXORA

An educational platform: course catalog, lessons, quizzes, a learning dashboard and a demo study assistant.
React, TypeScript, Tailwind CSS, React Router and Recharts, built with Vite. There is no server.

```sh
npm install
npm run dev        # http://localhost:5173
npm test           # streaks, study plans, assistant search, content checks
npm run test:e2e   # browser tests on desktop, tablet and phone sizes
npm run build      # type-check, then build to dist/
```

Before the first browser test run, download the browser with `npx playwright install chromium`. The tests build and
serve the site themselves. Add `-- --project=mobile` for one screen size, or `-- --ui` to watch them run.

When you host `dist/`, send unknown paths to `index.html`, because routes are handled in the browser.

## Where things are

| Folder | Contents |
| --- | --- |
| `src/data` | `catalog.ts` has courses and paths. `content/` has lesson text and quizzes, one file per subject, loaded on demand. |
| `src/lib` | Logic without interface: the saved state (`store.ts`), streaks and progress, the study planner, the assistant's search. |
| `src/components` | Shared pieces, such as the practice log, the course figures and the page layout. |
| `src/pages` | One file per route. Routes are listed in `App.tsx`. |
| `e2e` | Browser tests, one file per area. Any browser console error fails the test. |
| `src/styles.css` | Colors, type sizes and other design tokens. |

To add a course: an entry in `catalog.ts`, its lessons and quiz in `content/<subject>.ts` (the correct answer goes
first; options are shuffled on screen) and a figure in `CourseFigure.tsx`. `npm test` reports anything missing.

## What is simulated

- **Accounts** are profiles in this browser's LocalStorage (`nexora:v1`). There are no passwords.
- **Payments**: enrolling in a paid course is free, and the page says so.
- **The assistant** searches the lessons and a few prepared answers. To connect a real one, replace `askReply` in `pages/Assistant.tsx` and its label.
- **People, quotes and contact details** are invented.
