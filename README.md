# SkillBridge

**Bridge the Gap Between Learning and Your Dream Career.**

SkillBridge is a MERN career and skill development platform for students, fresh graduates and entry-level developers. It helps people record their current skills, compare them with career requirements, follow learning roadmaps and review progress based on their saved activity.

> **Current verification status:** the backend test suite and frontend production build pass. No MongoDB connection string was provided in this development session, so database-backed workflows, seed execution and live browser integration have not been verified. See [Known limitations](#known-limitations).

## The problem

People starting a software career often know they need to learn, but are unsure what they already know, which skills a role expects and what a realistic next step should be. SkillBridge connects a user's own skill inventory to career requirements and turns gaps into trackable learning actions.

## Features

- **Accounts:** registration, login, logout, persistent HTTP-only JWT cookie, current-user lookup, profile editing and password changes.
- **Skill inventory:** create, view, edit, delete, search and filter personal skills; duplicate names are prevented per account; strongest and developing skills are highlighted.
- **Career Explorer:** browse and filter seeded career paths, view required skills and learning topics, set a target career and save or remove favorites.
- **Skill gap analysis:** compare only the selected career's requirements to the user's skills. Beginner, Intermediate, Advanced and Expert score 1–4; achieved points are capped at each requirement, missing skills score zero and unrelated skills do not count.
- **Roadmaps:** create and edit stages and topics, use a Full Stack Developer starter template, mark topics complete and track progress from completed topics.
- **Learning goals:** create, update and remove goals, set deadlines and status, and update progress. Upcoming and overdue items are identified from their saved target dates.
- **Assessments:** seeded JavaScript, React, HTML/CSS, Node.js and MongoDB quizzes. The API withholds answers until submission and scores submitted question IDs and options on the server. Results include answer review and account-specific history.
- **Dashboard and progress:** display skill levels, readiness, roadmaps, goals, quiz results and recent activity derived from database records.
- **Responsive interface:** dark SaaS-style React UI with desktop navigation, a mobile sidebar, forms, loading/error/empty states and responsive cards.

## Technology

| Area | Technologies |
|---|---|
| Client | React 18, Vite 6, JavaScript, Tailwind CSS 3, React Router, Axios, React Icons |
| API | Node.js, Express 4, JavaScript |
| Data | MongoDB, Mongoose 8 |
| Authentication | bcryptjs password hashes, JWT, HTTP-only cookies |
| Validation and tests | Zod, Mongoose validation, Node.js test runner, Supertest |

Frontend and backend dependencies and package-lock files are separate. No TypeScript, alternate database, or alternate backend framework is used.

## Architecture

The browser sends JSON requests through one Axios client with `withCredentials` enabled. React context restores the signed-in user from `/api/auth/me`; protected routes render only after that lookup. Express applies JSON limits, credentialed CORS and cookie parsing, then mounts resource routes. Authentication resolves the HTTP-only JWT to a user; database queries for user-owned records include that user ID. Controllers validate request payloads and call Mongoose models or focused services. A centralized error handler returns safe JSON errors without exposing stack traces or database internals.

Career readiness is calculated on the server:

```text
readiness = round(sum(min(user proficiency, required proficiency)) /
                  sum(required proficiency) * 100)
```

Missing requirements contribute zero. Only one strongest entry per normalized skill name can match a requirement. Roadmap completion is `completed topics / total topics × 100`. Quiz answer keys remain in the database and are removed from the public quiz response; submitted scores are never accepted from the client.

## Repository structure

```text
.
├── backend/
│   ├── config/             # Environment and MongoDB connection
│   ├── controllers/        # HTTP request handlers
│   ├── middleware/         # Authentication and error handling
│   ├── models/             # User, Skill, Career, Roadmap, Goal, Quiz, AssessmentResult
│   ├── routes/             # REST resource routes
│   ├── seeders/            # Repeatable career and quiz reference data
│   ├── services/           # Readiness and quiz scoring
│   ├── tests/              # Backend tests
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── src/
│   │   ├── components/     # Shared UI and application layout
│   │   ├── context/        # Authentication state
│   │   ├── pages/          # Auth, dashboard and feature pages
│   │   ├── routes/         # Protected route
│   │   ├── services/       # Cookie-aware Axios client
│   │   ├── styles.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── screenshots/            # Reserved for genuine application screenshots
├── .gitignore
└── README.md
```

## Data model

All models use Mongoose timestamps. `User` owns a unique normalized email, password hash, target career and saved career references. `Skill`, `Roadmap`, `Goal` and `AssessmentResult` each refer to their owning `User`. Skill names have a compound unique index per user. `Career` and `Quiz` are shared reference data, not per-user activity. Roadmap stages contain topic completion state; assessment results retain submitted choices and the answer review for that user's own history.

Career and quiz seed scripts update reference records by stable title, so running them again updates rather than duplicates the seeded entries. No user activity is seeded.

## API overview

All routes are prefixed with `/api`. Successful responses use `{ "success": true, "message": "...", "data": ... }`; errors use `{ "success": false, "message": "...", "errors": [...] }` when field details apply.

| Resource | Endpoints |
|---|---|
| Health | `GET /health` |
| Auth | `POST /auth/register`, `/auth/login`, `/auth/logout`; `GET /auth/me` |
| Profile | `GET /users/profile`, `PUT /users/profile`, `PUT /users/change-password` |
| Skills | `GET/POST /skills`, `GET/PUT/DELETE /skills/:id` |
| Careers | `GET /careers`, `GET /careers/:id`, `PUT /careers/target`, `GET /careers/saved`, `POST/DELETE /careers/:id/save`, `POST /careers/:id/analyze` |
| Roadmaps | `GET/POST /roadmaps`, `GET/PUT/DELETE /roadmaps/:id` |
| Goals | `GET/POST /goals`, `GET/PUT/DELETE /goals/:id` |
| Assessments | `GET /assessments`, `GET /assessments/:id`, `POST /assessments/submit`, `GET /assessments/history` |
| Analytics | `GET /analytics/dashboard`, `GET /analytics/progress` |

Routes that access a user's data require the authentication cookie. Read-only career and quiz browsing does not require an account.

## Prerequisites

- Node.js 20 LTS (Node 18.17+ is the minimum for the Vite version in the lockfile).
- npm.
- MongoDB Atlas or a local MongoDB instance.

## MongoDB and environment setup

1. Create a MongoDB database (Atlas works) and a database user with access to it. For Atlas, allow the development machine's IP in Network Access.
2. Copy `backend/.env.example` to `backend/.env`. Set `MONGO_URI` to the connection URI, `JWT_SECRET` to a long randomly generated secret, `CLIENT_URL` to the frontend origin, and `PORT`/`NODE_ENV` as needed. Do not put credentials in Git.
3. Copy `frontend/.env.example` to `frontend/.env`. Set `VITE_API_URL` to the backend API base URL, normally `http://localhost:5000/api`.
4. With MongoDB configured, seed only shared reference data:

   ```powershell
   npm run seed:careers --prefix backend
   npm run seed:quizzes --prefix backend
   ```

The API will fail to start without `MONGO_URI` and a configured `JWT_SECRET`. No database URI is included in this repository.

## Install and run

Run commands from the repository root. `npm ci` uses each application's package lockfile and creates ignored local `node_modules` folders.

```powershell
npm ci --prefix backend
npm ci --prefix frontend
```

In one terminal, start the API:

```powershell
npm run dev --prefix backend
```

In another terminal, start the web app:

```powershell
npm run dev --prefix frontend
```

Vite prints its local URL (normally `http://localhost:5173`). Register an account, then add skills, choose a target career and create learning plans. No demonstration user data is created for you.

## Testing and production build

```powershell
npm test --prefix backend
npm run build --prefix frontend
```

Backend tests cover safe health/error responses, validation, cookie flags and token expiration, skill gap edge cases, quiz seed question counts, public-answer filtering, and backend scoring/input validation. Database integration checks require a configured MongoDB instance and are not part of the current credential-free test run.

## Screenshots

The `screenshots/` directory is reserved for genuine captures of a running, configured application. No screenshots are included yet: a connected database and browser session were not available during this implementation. Add actual captures after starting the application; do not use mock or fabricated product screenshots.

## Code0 development activities

These are activities that occurred during this implementation; the verification claims below refer only to commands actually run in this session.

1. **Backend and authentication foundation:** Code0 created the Express app, Mongoose user model, cookie/JWT authentication, profile/password routes, environment example and tests. The developer checked `npm install --prefix backend` and `npm test --prefix backend`; after making the test harness explicitly use test mode, all four foundation tests passed.
2. **Career and learning services:** Code0 added owned skill/career/roadmap/goal APIs, career seed records and server-side readiness scoring. The developer checked the scoring cases in the backend test output; all six tests at that stage passed.
3. **Secure quiz and analytics APIs:** Code0 added five quiz topics, server-side result scoring, answer sanitization, history and data-derived analytics. The developer checked the public quiz and scoring test cases; the final backend suite passed all eight tests.
4. **React implementation and integration:** Code0 created the responsive account shell and dashboard, then implemented the feature pages and Axios integration. The developer ran the frontend production build; Vite transformed 115 modules successfully. Browser-driven interaction tests and a live database were not available, so those checks remain for setup with MongoDB.

## Known limitations

- A MongoDB URI was not supplied during the initial Code0 implementation session, so database connectivity and end-to-end integration were not verified during that session. Subsequent local manual testing covered authentication, skills, career selection, skill gap analysis, roadmaps, learning goals, assessments and progress tracking.
- Automated browser testing has not been implemented. Manual browser testing was performed on the local application, but comprehensive cross-browser and accessibility testing remains pending.
- No actual screenshots have been captured. Add genuine screenshots after capturing them from the running application.

## Future improvements

- Add MongoDB-backed integration tests for registration/login/logout, resource ownership, profile/password updates, seed execution and cross-account isolation.
- Add browser-driven responsive and accessibility checks, plus capture real screenshots.
- Review dependency advisories and add an automated dependency update policy.
- Consider a dedicated notification/activity feed, refresh-token strategy and deployment-specific cookie/CSRF policy before production use.
- Deploy the client and API with HTTPS, production secrets and monitored database backups.

## Security notes

Passwords are hashed with bcryptjs and never selected by default from the User model. JWTs are stored in HTTP-only, same-site cookies; credentialed CORS accepts the configured client origin. Request payloads are validated, user-owned resource queries include the authenticated user ID, errors avoid returning stack traces, and quiz scores are calculated from server-held answer keys. Before production, configure HTTPS and secrets, review dependency advisories, add database integration/security tests, and assess deployment-specific CSRF and cookie requirements.
