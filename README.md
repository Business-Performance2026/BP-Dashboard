# Business Performance Platform (BP Dashboard)

Live site: https://business-performance2026.github.io/BP-Dashboard/

- `index.html` is the published app: one self-contained file built from `src/`, connected to Firebase project `mobtaker-69bb8`.
- `src/` holds the editable source (HTML, CSS, JS, seed data, Word template, bundled libraries).
- `firestore.rules` holds the Firestore security rules to paste into Firebase Console → Firestore → Rules.

## Firebase setup
1. Firestore Database created, with the rules from `firestore.rules` published.
2. Authentication → Sign-in method → Email/Password enabled, and users added under Users.
3. Authentication → Settings → Authorized domains includes `business-performance2026.github.io`.
