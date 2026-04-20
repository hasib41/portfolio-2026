# Portfolio Website — MERN + Firebase

A production-grade personal portfolio with a public site and admin CMS.

- **Frontend**: React 18 + Vite, React Router, Axios, Firebase Auth (client SDK)
- **Backend**: Node.js + Express, Firebase Admin SDK, Zod validation, Helmet, rate limiting
- **Database**: Firebase Firestore (replaces MongoDB in the traditional MERN stack)
- **Auth**: Firebase Authentication with custom-claims-based admin role
- **Design source**: [`Portfolio.html`](./_design/Portfolio.html) — editorial dark theme

---

## Project layout

```
portfolio-website/
├── client/            # React (Vite) frontend — public site + admin panel
│   ├── src/
│   │   ├── api/           axios client with bearer-token interceptor
│   │   ├── components/    shared UI + admin ResourceManager
│   │   ├── context/       Firebase auth context
│   │   ├── hooks/         data + reveal-on-scroll hooks
│   │   ├── lib/firebase.js firebase web SDK init
│   │   ├── pages/
│   │   │   ├── Portfolio.jsx    public portfolio (pixel match to design)
│   │   │   └── admin/           login, dashboard, managers
│   │   ├── styles/        globals + portfolio + admin CSS
│   │   └── utils/         fallback seed data used before DB is populated
│   └── .env.example
├── server/            # Express API
│   ├── src/
│   │   ├── config/        env + Firebase Admin init
│   │   ├── middleware/    auth, error, validate
│   │   ├── routes/        profile, projects, experience, stack,
│   │   │                  testimonials, metrics, now, messages
│   │   ├── scripts/       seed.js, setAdmin.js
│   │   ├── utils/         crud helpers, HttpError
│   │   └── validators/    zod schemas
│   └── .env.example
├── firestore.rules    # least-privilege rules (writes through server only)
└── README.md
```

---

## 1. Firebase setup

1. Create a Firebase project at https://console.firebase.google.com
2. **Authentication** → **Sign-in method** → enable **Email/Password**.
3. **Firestore Database** → **Create database** (production mode, same region as your hosting).
4. **Project settings → Service accounts → Generate new private key.** Save the JSON file to `server/serviceAccountKey.json` (git-ignored).
5. **Project settings → General → Your apps → Web app**. Copy the `firebaseConfig` values into `client/.env`.
6. Deploy security rules:
   ```bash
   npm i -g firebase-tools
   firebase login
   firebase init firestore   # select existing project, accept firestore.rules
   firebase deploy --only firestore:rules
   ```

### Create your admin user

In Firebase Console → Authentication → Users → **Add user** (email + password).
Then mark them admin from the server:

```bash
cd server
npm install
cp .env.example .env          # fill values
node src/scripts/setAdmin.js you@example.com
```

The user must sign out and back in for the `admin: true` claim to propagate.

---

## 2. Server

```bash
cd server
npm install
cp .env.example .env
# Fill FIREBASE_SERVICE_ACCOUNT_PATH (or the 3 FIREBASE_* inline vars)
# Optional: ADMIN_UIDS=uid1,uid2  (alternative to custom claims)

npm run seed        # one-time — populates Firestore with default content
npm run dev         # starts on :5000
```

### API (all JSON)

| Method | Path                 | Auth    | Notes                              |
| ------ | -------------------- | ------- | ---------------------------------- |
| GET    | `/api/health`        | public  | liveness check                     |
| GET    | `/api/profile`       | public  | single-doc profile                 |
| PUT    | `/api/profile`       | admin   | upsert profile                     |
| GET    | `/api/{collection}`  | public  | list — projects, experience, stack, testimonials, metrics, now |
| GET    | `/api/{collection}/:id` | public |                                 |
| POST   | `/api/{collection}`  | admin   | create                             |
| PUT    | `/api/{collection}/:id` | admin | partial update                   |
| DELETE | `/api/{collection}/:id` | admin | delete                            |
| POST   | `/api/messages`      | public (rate-limited) | contact form          |
| GET    | `/api/messages`      | admin   | list inbound messages              |
| PATCH  | `/api/messages/:id`  | admin   | `{ read: boolean }`                |
| DELETE | `/api/messages/:id`  | admin   | delete                             |

Auth: send `Authorization: Bearer <firebase-id-token>`. The client does this automatically.

---

## 3. Client

```bash
cd client
npm install
cp .env.example .env
# Fill VITE_FIREBASE_* + VITE_API_BASE_URL
npm run dev         # starts on :5173
```

Routes:

- `/` — public portfolio, pulls live data from the API (falls back to seed data if the API is unreachable so the design always renders).
- `/admin/login` — Firebase email/password sign-in.
- `/admin` — dashboard (counts, quick actions).
- `/admin/profile` — edit identity, bio, social, current role, stats.
- `/admin/projects` — CRUD projects with inline forms.
- `/admin/experience` — CRUD work history.
- `/admin/stack` — CRUD stack cards (with comma-separated tags).
- `/admin/metrics` — CRUD the 60-second scan stats.
- `/admin/now` — CRUD the "this month" list.
- `/admin/testimonials` — CRUD testimonials.
- `/admin/messages` — inbound contact messages (mark read, reply, delete).

---

## 4. Design → code mapping

| Design element (Portfolio.html) | Component / file                                |
| ------------------------------- | ----------------------------------------------- |
| Dark editorial palette, fonts, keyframes | `client/src/styles/portfolio.css`      |
| Hero (split-text, portrait, role bar)    | `Portfolio.jsx` + `PortraitSVG.jsx`    |
| Masthead ticker with glow dots           | `.ticker` in `Portfolio.jsx`           |
| 60-second scan metrics with count-up     | `CountUp` in `Portfolio.jsx`           |
| Work list with floating preview          | `.work-list` + `.work-preview`         |
| "Working on" shimmer card                | `.now-card`                            |
| Experience list                          | `.xp-list`                             |
| Stack 3-column grid                      | `.stack-grid`                          |
| Testimonial                              | `.testi`                               |
| Huge "Let's talk" contact                | `.contact` + `ContactForm.jsx`         |
| Custom cursor, magnetic hovers, reveal   | Effect hooks in `Portfolio.jsx`        |

The admin panel is new scaffolding — it reuses the same palette/fonts so it feels like the same product, but the layout is utilitarian (sidebar + cards).

---

## 5. Security notes

- All mutations go through the Express API, which verifies the Firebase ID token and the `admin: true` custom claim (or an `ADMIN_UIDS` allowlist) before touching Firestore.
- Firestore rules (`firestore.rules`) deny all direct client writes; reads of public collections are allowed so you can swap to direct Firestore queries later if you want.
- Contact form has a per-IP rate limit (5 submissions / 10 min) and global API limit (120 req/min).
- Helmet + CORS locked to `CLIENT_ORIGIN`.
- Zod validates every admin payload before write.

---

## 6. Deploy

- **Server**: any Node host (Render, Railway, Fly, Cloud Run). Set all `server/.env` vars. Mount the service account JSON securely (or use the inline 3-var form).
- **Client**: Vercel / Netlify / Firebase Hosting. Build with `npm run build`, deploy `dist/`. Set `VITE_*` env vars in the host.
- Make sure `CLIENT_ORIGIN` on the server matches the deployed frontend URL, and `VITE_API_BASE_URL` points to the deployed server.
