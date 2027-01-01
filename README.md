
# SkillBridge

**Bridge the Gap Between Learning and Your Dream Career.**

SkillBridge is a MERN career and skill development platform for students, fresh graduates and entry-level developers. It helps users record their current skills, compare them with career requirements, follow user-created learning roadmaps, and monitor their progress.

> **Current verification status:** The backend test suite passes all 15 tests, and the frontend production build succeeds with 115 modules transformed. The developer manually tested the application using a local MongoDB connection and verified authentication, skills, career selection, skill gap analysis, profile target-career updates, roadmaps, learning goals, assessments and progress tracking. Automated browser testing and comprehensive cross-browser and accessibility testing have not yet been implemented.

## The Problem

People starting a software career often know they need to learn, but are unsure what they already know, which skills a role expects and what a realistic next step should be. SkillBridge connects a user's skill inventory to career requirements and turns skill gaps into trackable learning actions.

## Features

- **Accounts:** Registration, login, logout, persistent HTTP-only JWT cookies, current-user lookup, profile editing and password changes.
- **Skill Inventory:** Create, view, edit, delete, search and filter personal skills. Duplicate names are prevented per account.
- **Career Explorer:** Browse and filter seeded career paths, view required skills and learning topics, set a target career and save or remove favorite careers.
- **Skill Gap Analysis:** Compare the selected career's requirements with the user's skills. Beginner, Intermediate, Advanced and Expert score 1–4. Missing skills score zero.
- **Learning Roadmaps:** Create and edit personal roadmaps, organize them into stages and topics, mark topics as complete, and track progress based on completed topics.
- **Learning Goals:** Create, update and remove goals, set deadlines and status, and update progress.
- **Assessments:** Practice with seeded JavaScript, React, HTML/CSS, Node.js and MongoDB quizzes. The API withholds answers until submission and calculates scores on the server.
- **Dashboard and Progress:** View skill levels, career readiness, roadmaps, goals, quiz results and recent activity.
- **Responsive Interface:** Dark SaaS-style React interface with desktop navigation, mobile sidebar, forms, loading, error and empty states.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React 18, Vite 6, JavaScript, Tailwind CSS 3, React Router, Axios, React Icons |
| Backend | Node.js, Express 4, JavaScript |
| Database | MongoDB, Mongoose 8 |
| Authentication | bcryptjs, JWT, HTTP-only cookies |
| Validation and Testing | Zod, Mongoose validation, Node.js test runner, Supertest |

Frontend and backend dependencies and package-lock files are maintained separately. The project uses JavaScript and JSX rather than TypeScript.

## Architecture

The browser sends JSON requests through a shared Axios client with `withCredentials` enabled.

React authentication context restores the signed-in user through `/api/auth/me`. Protected routes render only after the authentication lookup is completed.

The Express backend applies JSON request limits, credentialed CORS and cookie parsing, then mounts API routes for authentication, users, skills, careers, roadmaps, goals, assessments and analytics.

Authentication middleware resolves the HTTP-only JWT cookie to a user. Database queries for user-owned records include the authenticated user's ID to maintain account-level data separation.

Controllers validate request payloads and interact with Mongoose models or focused services. A centralized error handler returns safe JSON errors without exposing stack traces or database internals.

### Career Readiness Calculation

Career readiness is calculated on the server:

```text
readiness = round(
  sum(min(user proficiency, required proficiency)) /
  sum(required proficiency) * 100
)
```

Missing requirements contribute zero. Only the strongest entry for each normalized skill name can match a career requirement.

Roadmap completion is calculated as:

```text
Roadmap progress = (completed topics / total topics) * 100
```

Quiz answer keys remain on the server and are removed from public quiz responses. Submitted scores are calculated by the backend rather than accepted from the client.

## Repository Structure

```text
.
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seeders/
│   ├── services/
│   ├── tests/
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── styles.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── screenshots/
├── .gitignore
└── README.md
```

## Data Model

All Mongoose models use timestamps.

- **User:** Stores a unique normalized email, password hash, target career and saved career references.
- **Skill:** Stores a user's skills and proficiency levels. Skill names have a compound unique index per user.
- **Career:** Stores shared career reference data, including required skills and learning topics.
- **Roadmap:** Stores user-created learning roadmaps, stages, topics and topic completion states.
- **Goal:** Stores user-owned learning goals, deadlines, status and progress.
- **Quiz:** Stores shared quiz questions and server-held answer keys.
- **AssessmentResult:** Stores user-specific assessment attempts, submitted choices, scores and answer reviews.

`Skill`, `Roadmap`, `Goal` and `AssessmentResult` reference their owning user. `Career` and `Quiz` are shared reference data rather than per-user activity.

Career and quiz seed scripts update reference records by stable title, so running them again updates existing seeded entries instead of creating duplicates. No user activity is seeded.

## API Overview

All API routes are prefixed with `/api`.

Successful responses follow this structure:

```json
{
  "success": true,
  "message": "...",
  "data": {}
}
```

Error responses follow this structure:

```json
{
  "success": false,
  "message": "...",
  "errors": []
}
```

| Resource | Endpoints |
|---|---|
| Health | `GET /health` |
| Authentication | `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me` |
| Profile | `GET /users/profile`, `PUT /users/profile`, `PUT /users/change-password` |
| Skills | `GET/POST /skills`, `GET/PUT/DELETE /skills/:id` |
| Careers | `GET /careers`, `GET /careers/:id`, `PUT /careers/target`, `GET /careers/saved`, `POST/DELETE /careers/:id/save`, `POST /careers/:id/analyze` |
| Roadmaps | `GET/POST /roadmaps`, `GET/PUT/DELETE /roadmaps/:id` |
| Goals | `GET/POST /goals`, `GET/PUT/DELETE /goals/:id` |
| Assessments | `GET /assessments`, `GET /assessments/:id`, `POST /assessments/submit`, `GET /assessments/history` |
| Analytics | `GET /analytics/dashboard`, `GET /analytics/progress` |

Routes that access user-specific data require the authentication cookie. Read-only career and quiz browsing does not require an account.

## Prerequisites

- Node.js 20 LTS (Node 18.17+ is the minimum for the Vite version in the lockfile).
- npm.
- MongoDB Atlas or a local MongoDB instance.

## MongoDB and Environment Setup

1. Create a MongoDB database using MongoDB Atlas or a local MongoDB instance.
2. For MongoDB Atlas, create a database user and allow your development machine's IP address in Network Access.
3. Copy `backend/.env.example` to `backend/.env`.
4. Configure the backend environment variables:

```dotenv
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

5. Copy `frontend/.env.example` to `frontend/.env`.
6. Configure the frontend API URL:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

7. With MongoDB configured, seed the shared career and quiz reference data:

```powershell
npm run seed:careers --prefix backend
npm run seed:quizzes --prefix backend
```

The API requires a valid `MONGO_URI` and a configured `JWT_SECRET`. Environment files containing credentials must not be committed to Git.

## Installation and Running

Run commands from the repository root.

Install backend dependencies:

```powershell
npm ci --prefix backend
```

Install frontend dependencies:

```powershell
npm ci --prefix frontend
```

Start the backend in the first terminal:

```powershell
npm run dev --prefix backend
```

Start the frontend in a second terminal:

```powershell
npm run dev --prefix frontend
```

Vite normally serves the application at:

```text
http://localhost:5173
```

Register an account, add your skills, choose a target career, analyze skill gaps, create learning roadmaps and goals, and practise with assessments.

No demonstration user data is created automatically.

## Testing and Production Build

Run the backend test suite:

```powershell
npm test --prefix backend
```

Build the frontend for production:

```powershell
npm run build --prefix frontend
```

### Latest Verification Results

| Verification | Result |
|---|---|
| Backend automated tests | 15 passed |
| Frontend production build | Passed |
| Vite modules transformed | 115 |
| Manual application testing | Completed successfully |

Backend tests cover health and error responses, validation, cookie flags and token expiration, skill gap edge cases, quiz seed question counts, public-answer filtering, scoring and input validation.

MongoDB-backed integration tests are not part of the automated test suite.

## Screenshots

The `screenshots/` directory is reserved for genuine captures of the running application.

No screenshots are currently included. The application has been manually tested locally, but actual screenshots still need to be captured and added.

## Code0 Development Activities

Code0 assisted with implementation and development tasks during the SkillBridge project. The following activities describe the development work and distinguish automated verification from the developer's manual testing.

1. **Backend and Authentication Foundation:** Code0 helped create the Express application, Mongoose user model, cookie/JWT authentication, profile and password routes, environment configuration and backend tests. The developer ran the backend installation and test commands and reviewed the test results.

2. **Career and Learning Services:** Code0 helped implement user-owned skill, career, roadmap and goal APIs, career seed records and server-side career readiness calculations. The developer reviewed the skill gap scoring behavior and manually tested the related application workflows.

3. **Secure Assessments and Analytics:** Code0 helped implement quiz topics, server-side assessment scoring, answer sanitization, assessment history and data-driven analytics. The developer reviewed the backend test results and manually tested quiz attempts and progress tracking.

4. **React Frontend and Integration:** Code0 helped build the responsive React application, authentication interface, dashboard, feature pages and Axios integration with the backend. The developer ran the frontend production build and manually tested the application in the browser.

5. Debugging, Integration and Quality Verification:** Code0 assisted in identifying and resolving implementation issues across frontend and backend integration, including API communication, authentication state and feature workflows. The developer independently verified the changes by running all 15 backend tests, executing the frontend production build and manually testing the major application features. The final outcome was a working integrated application with passing backend tests and a successful frontend production build.



## Known Limitations

- Automated browser testing has not been implemented.
- Comprehensive cross-browser and accessibility testing remains pending.
- MongoDB-backed integration tests are not included in the automated test suite.
- No actual application screenshots are included yet.
- Dependency advisories should be reviewed and resolved as appropriate before production deployment.
- Production deployment, HTTPS configuration, monitoring and backup procedures still need to be completed.

## Future Improvements

- Add MongoDB-backed integration tests for registration, login, logout, profile and password updates, seed execution and cross-account data isolation.
- Add automated browser tests for important user workflows.
- Add responsive and accessibility checks.
- Capture and include genuine application screenshots.
- Review dependency advisories and introduce an automated dependency update policy.
- Consider a dedicated notification and activity feed, refresh-token strategy and deployment-specific cookie/CSRF policy before production use.
- Deploy the frontend and backend with HTTPS, production secrets and monitored database backups.

## Security Notes

Passwords are hashed with bcryptjs and are not selected by default from the User model. JWTs are stored in HTTP-only, same-site cookies, and credentialed CORS accepts the configured client origin.

Request payloads are validated, user-owned resource queries include the authenticated user ID, and errors avoid exposing stack traces or database internals. Quiz scores are calculated using server-held answer keys rather than client-submitted scores.

Before production deployment, configure HTTPS and secure secrets, review dependency advisories, add database integration and security tests, and assess deployment-specific CSRF and cookie requirements.
