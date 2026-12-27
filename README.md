# Setup
1. Firebase: create a project, add a Web app, paste its config into `firebase-config.js`.
2. Authentication > Sign-in method: enable **Anonymous** and **Email/Password**. Under Users, add yourself. Under Settings, turn off user sign-up (create/delete).
3. Firestore: create the database, paste `firestore.rules` into Rules, publish.
4. Firestore > Data: collection `admins`, document ID = your user's UID, any field (e.g. `role: "owner"`).
5. Get a key at aistudio.google.com. In Netlify > Environment variables add `GEMINI_API_KEY`.
6. Edit FACTS in `netlify/functions/ask.mjs`.
7. Deploy from GitHub or with `netlify deploy --prod`. Drag-and-drop upload will NOT run the AI function.

Sign in at `yoursite/#admin`.
