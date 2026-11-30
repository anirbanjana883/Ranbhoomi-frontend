# Ranbhoomi frontend

React 19, Vite, Tailwind CSS, Redux Toolkit, CodeMirror, Socket.IO, and tldraw.
The interface uses matte neutral surfaces, readable text, and orange accents.

## Run locally

Use Node.js 22.14 or newer. From this directory:

```sh
npm ci
npm run dev
```

Create a local `.env` using [`.env.example`](./.env.example) if one is not already
configured. `VITE_API_URL` is the backend origin, without `/api`. Firebase's web
API key enables Google sign-in. Browser environment variables are public: never
put provider secrets, database credentials, or Judge0 credentials here.

On Windows PowerShell, use `npm.cmd` if execution policy blocks `npm.ps1`.
The backend must allow the frontend origin for cookies, HTTP requests, and
Socket.IO connections. Production authentication requires HTTPS.

## Source structure

| Location | Responsibility |
| --- | --- |
| [`src/app/`](./src/app) | Application shell, lazy routes, access guards, error boundary, notifications |
| [`src/features/`](./src/features) | Auth, home, problems, contests, interviews, roadmaps, community, profile, admin, premium |
| Feature `pages/` | Route components and screen composition |
| Feature `components/` | Focused views, forms, tables, and panels |
| Feature `hooks/` | State, effects, fetching, and interaction behavior |
| Feature `services/` | API operations and response contracts where shared or complex |
| Feature `data/` | Static configuration and feature constants |
| [`src/shared/`](./src/shared) | Navigation, reusable controls, loading/empty states, resize and polling hooks |
| [`src/api/axios.js`](./src/api/axios.js) | Backend origin, request timeout, and cookie-enabled HTTP client |
| [`src/store/`](./src/store) | Redux session state |
| [`src/styles/`](./src/styles) | Theme tokens, base styles, markdown, responsive workspace behavior |
| [`tests/`](./tests) | Contract tests and mocked browser regression suite |

Pages load on demand. Firebase loads when Google sign-in is requested, and the
whiteboard loads when its interview tab is opened. Features and shared modules
must not import the application shell. The source check resolves relative
imports and limits JavaScript/JSX source files to 300 lines.

## Visual system

Edit [`tokens.css`](./src/styles/tokens.css) for the shared palette:

- Page: `#1a1a1a`
- Panels: `#262626`
- Editor: `#1e1e1e`
- Primary text: `#f2f2f2`
- Secondary text: `#b8b8b8`
- Orange accent: `#ffa116`

Use solid fills and borders. Decorative glow, blur, and animated background
effects are excluded. Keyboard focus, reduced motion, labeled controls, mobile
navigation, and vertically stacked mobile coding panels are supported.

## Execution flows

| Action | Transport and behavior |
| --- | --- |
| Practice Run | `run_code` over Socket.IO; sample cases, no persisted submission |
| Practice Submit | `POST /api/submissions`; practice queue and submission history |
| Contest Run | Shared `run_code` sample runner |
| Contest Submit | `POST /api/contest-submissions`; contest context and dedicated queues |

Judge0 execution remains on the backend's hosted API integration. Run results
arrive over Socket.IO. Submit results use socket notifications with bounded
HTTP polling as fallback; requests and timers are cancelled when the page leaves.
Practice and contest Run share the backend rate limit.

## Validation

```sh
npm run validate
npm run test:browser
```

`validate` runs source checks, ESLint with zero allowed warnings, six contract
tests, and the production build. `test:browser` runs Playwright with mocked
backend and execution traffic. It checks search, empty/error states, the four
Run/Submit actions, key feature/admin routes, password reset tokens, protected
routes, checkout amounts, and desktop/mobile layouts. It never creates real
submissions, accounts, contests, or payments.

The browser suite uses installed Microsoft Edge on Windows. Elsewhere install
the Playwright browser with `npx playwright install chromium`. Set
`PLAYWRIGHT_CHANNEL` to choose another installed browser. Screenshots and failure
traces are written under ignored `.qa/`. A running development server on port
5173 is reused; otherwise Playwright starts it.

The Firebase dependency tree pins an older gRPC series. The package override
selects the patched same-major `@grpc/grpc-js` release; keep it until the upstream
pin is fixed. Judge0, Google sign-in, live payments/webhooks, databases, and
multi-user media collaboration still require live integration checks. The
editor and whiteboard libraries also produce large lazy chunks; inspect bundle
sizes when adding features.

## Production build

```sh
npm run build
npm run preview
```

Serve `dist/` with an SPA fallback to `index.html`. The existing Vercel rewrite
configuration supports deep links. Configure the real backend origin at build
time. Build output is generated and is not source.
