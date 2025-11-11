# Template - Vue.js + NestJS + Supabase Boilerplate

A full-stack boilerplate application featuring Vue 3 with Vuetify, NestJS backend, and Supabase integration.

## Tech Stack

- **Frontend**: Vue 3 + TypeScript + Vite + Vuetify 3
- **Backend**: NestJS + TypeScript
- **Database & Auth**: Supabase

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Supabase account and project

## Setup Instructions

### 1. Clone the repository

```bash
git clone <repository-url> Template
cd Template
```

### 2. Install dependencies (workspaces)

```bash
npm install --legacy-peer-deps
```

> ℹ️ `--legacy-peer-deps` avoids peer warnings from the latest NestJS / Vite packages.  
> Once installed, workspace packages (`frontend`, `backend`) share the same root `node_modules`.

Or install individually if you prefer:

```bash
npm install
cd frontend && npm install
cd ../backend && npm install
```

### 3. Configure Supabase

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key from the Supabase dashboard
3. Copy environment example files and fill in your credentials:

```bash
# Frontend
cp frontend/.env.example frontend/.env

# Backend
cp backend/.env.example backend/.env
```

### 4. Update environment variables

**Frontend (.env)**:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_URL=http://localhost:3000
VITE_SUPABASE_REDIRECT_URL=http://localhost:5173/auth/callback
VITE_SUPABASE_REDIRECT_URL=http://localhost:5173/auth/callback
```

> Make sure the redirect URL matches what you add in the Supabase dashboard.

**Backend (.env)**:
```
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
PORT=3000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRES_IN=7d
# Optional override for production OAuth callback
# SUPABASE_REDIRECT_URL=https://your-production-app.com/auth/callback
```

### 5. Enable Google OAuth (Optional)

1. In the Supabase dashboard, go to **Authentication → Providers → Google** and enable it.
2. Add your Google OAuth client ID and secret (create in Google Cloud Console).
3. Set the redirect URL to match `VITE_SUPABASE_REDIRECT_URL` (e.g. `http://localhost:5173/auth/callback`).
4. In **Authentication → URL Configuration**, add both your development and production site URLs.

Once configured, users can sign in with Google. The frontend exchanges the Supabase session for a backend-issued JWT so existing API guards continue to work.


### 6. Run the application

**Development mode (runs both frontend and backend)**:
```bash
npm run dev
```

**Or run individually**:
```bash
# Backend (runs on http://localhost:3000)
npm run dev:backend

# Frontend (runs on http://localhost:5173)
npm run dev:frontend
```

### 7. Useful scripts

- `npm run build` – builds backend and frontend
- `npm run build:backend` / `npm run build:frontend`
- `npm run test:backend` – Jest unit tests
- `npm run lint:backend` – ESLint check/fix
- `npm run clean --workspace=backend` – clears `dist/` and `coverage/`

## Project Structure

```
Template/
├── frontend/             # Vue 3 + Vuetify app
│   ├── src/
│   │   ├── components/
│   │   ├── router/
│   │   ├── services/
│   │   ├── stores/
│   │   ├── views/
│   │   │   ├── AuthCallbackView.vue
│   │   │   ├── DashboardView.vue
│   │   │   ├── HomeView.vue
│   │   │   ├── LoginView.vue
│   │   │   └── RegisterView.vue
│   │   └── main.ts
│   ├── public/
│   └── package.json
├── backend/              # NestJS API server
│   ├── src/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.service.ts
│   │   │   └── dto/
│   │   │       ├── login.dto.ts
│   │   │       ├── oauth-exchange.dto.ts
│   │   │       └── register.dto.ts
│   │   ├── common/
│   │   ├── config/
│   │   ├── supabase/
│   │   ├── users/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── README.md
│   ├── TYPESCRIPT_SETUP.md
│   ├── nest-cli.json
│   ├── tsconfig.json
│   ├── tsconfig.build.json
│   └── package.json
├── ENV_SETUP.md          # Environment variable instructions
├── package.json          # Root workspace + shared scripts
└── README.md             # This file
```

## Features

- User authentication (login/register) via Supabase Auth
- Google OAuth sign-in via Supabase
- Protected routes in frontend
- JWT token handling
- API integration between frontend and backend
- Responsive design with Vuetify
- TypeScript support
- Hot module replacement for development

## Building for Production

```bash
npm run build
```

This will build both frontend and backend applications.

## Testing Google OAuth (Manual)

1. Start backend (`npm run dev:backend`) and frontend (`npm run dev:frontend`).
2. From the login screen, click **Continue with Google**.
3. Complete the Google consent flow; you should be redirected to `/auth/callback`.
4. After the exchange, you land on the dashboard with your Supabase/Google email displayed.
5. Open the browser dev tools → Network → call to `/users/me` should succeed with a backend-issued JWT.
6. Sign out to confirm both Supabase and backend sessions are cleared.

## Notes for New Contributors

- **TypeScript in dev**: the backend runs TypeScript directly (`nest start --watch`); no `.js` files are emitted until you run `npm run build`.
- **Workspace layout**: root `package.json` controls both apps; always install dependencies from the root unless you explicitly want to manage a single workspace.
- **Supabase admin keys**: never expose `SUPABASE_SERVICE_ROLE_KEY` to the frontend; keep it in backend `.env`.
- **Environment sync**: routes such as `/auth/callback` rely on matching values in Supabase, frontend `.env`, and (optionally) backend `.env`.

## License

MIT

