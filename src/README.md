# Business Performance Platform (v1)

12-Week Plan + PAM Documentation for Planning & Asset Management.

## Run it
- **Preview:** open `index.html` in a browser. Any email and password signs in, and data is kept in that browser.
- **Live (GitHub Pages + Firebase):** `firebase-config.js` is already set to project `mobtaker-69bb8`.
  1. Create a GitHub repository and upload all files in this folder. Settings → Pages → deploy from the `main` branch.
  2. In the Firebase console, create a project and add a **Web app**.
  3. Enable **Authentication → Email/Password**, and add your users (Users tab → Add user).
  4. Create a **Cloud Firestore** database, then paste `firestore.rules` into Firestore → Rules and publish.
  5. Authentication → Settings → Authorized domains: add `<your-user>.github.io`.
  6. Paste the web app config into `firebase-config.js` and commit.
  On the first sign-in the app loads the seed data (Cycle 8 plan and the 41 PAM documents) into Firestore.

## Files
| File | What it is |
|---|---|
| `index.html` | The page |
| `app.js` | The app (dashboard, plan, documents, reports, import, settings) |
| `styles.css` | Look and feel |
| `i18n.js` | Arabic translations (English is the default) |
| `data.js` | Seed data from the Cycle 8 Word form and the PAM master Excel |
| `template.js` | The original Word form, used to export the sprint report |
| `firebase-config.js` | Firebase settings (empty = preview mode) |
| `lib/` | JSZip, SheetJS and Firebase 10.12.2 (compat) |

## Rules used
- Project average = mean of its task percentages (tasks marked `-` are not counted).
- Sprint target = sprint number ÷ number of sprints in the cycle (Cycle 8 has 6 two-week sprints, Cycle 10 has 4 three-week sprints; the import works this out from the dates in the Word file).
- Status: Completed (100%), On Track (≥ target), At Risk (up to 10 points below), Delayed (more than 10 points below).
- A goal's tasks are spread across the sprints (6 tasks = one per sprint). A task that is due by the selected sprint and not complete needs a justification of delay.
