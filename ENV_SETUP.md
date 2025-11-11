# Environment Variables Setup

This file contains the environment variables needed for the application.

## Frontend Environment Variables

Create a file named `.env` in the `frontend` directory with the following variables:

```env
VITE_SUPABASE_URL=https://ppsnusjjtfevzooaknjc.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwc251c2pqdGZldnpvb2FrbmpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3OTgxNTYsImV4cCI6MjA3ODM3NDE1Nn0.uj6XJYFrNiyqkTDl8iK7dl89kMraTaoAfYdA5gPuVA4
VITE_API_URL=http://localhost:3000
VITE_SUPABASE_REDIRECT_URL=http://localhost:5173/auth/callback
```

## Backend Environment Variables

Create a file named `.env` in the `backend` directory with the following variables:

```env
# Server Configuration
PORT=3000
FRONTEND_URL=http://localhost:5173

# Supabase Configuration
SUPABASE_URL=https://ppsnusjjtfevzooaknjc.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwc251c2pqdGZldnpvb2FrbmpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3OTgxNTYsImV4cCI6MjA3ODM3NDE1Nn0.uj6XJYFrNiyqkTDl8iK7dl89kMraTaoAfYdA5gPuVA4
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwc251c2pqdGZldnpvb2FrbmpjIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2Mjc5ODE1NiwiZXhwIjoyMDc4Mzc0MTU2fQ.2GIQbvaJr7pvGXNLc9-QsSkHW7yzaIZFcwxkZb0Z8oc

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRES_IN=7d

# OAuth Redirects (optional overrides)
# SUPABASE_REDIRECT_URL=https://your-production-app.com/auth/callback
```

## How to Get Supabase Credentials

1. Go to [supabase.com](https://supabase.com) and create an account
2. Create a new project
3. Go to Project Settings > API
4. Copy the following:
   - **Project URL** → `SUPABASE_URL` and `VITE_SUPABASE_URL`
   - **anon public** key → `SUPABASE_ANON_KEY` and `VITE_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` (backend only)

## Important Notes

- Never commit `.env` files to version control
- The `JWT_SECRET` should be a strong, random string in production
- The `SUPABASE_SERVICE_ROLE_KEY` should never be exposed to the frontend
- Update `FRONTEND_URL` and `VITE_API_URL` for production deployments
- Ensure Supabase Authentication → Providers → Google is enabled and uses the same redirect URL as `VITE_SUPABASE_REDIRECT_URL`
- If you add additional OAuth providers, repeat this pattern (frontend redirect + backend exchange endpoint)

## Google OAuth Configuration (Supabase Dashboard)

1. Open Supabase console → **Authentication → Providers → Google** and enable it.
2. Paste the Google OAuth client ID and client secret you obtained from the Google Cloud Console.
3. Set the redirect URL to the same value as `VITE_SUPABASE_REDIRECT_URL` (e.g. `http://localhost:5173/auth/callback` for local development).
4. Go to **Authentication → URL Configuration** and add the base URLs for both your development (`http://localhost:5173`) and production sites.
5. Deploying to production? Update `VITE_SUPABASE_REDIRECT_URL` (frontend) and optionally `SUPABASE_REDIRECT_URL` (backend) to point to the hosted domain.

