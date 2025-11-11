# Backend - NestJS API

## Development Setup

### Running in Development Mode (No Compiled Files)

The backend runs TypeScript directly in development mode using NestJS's built-in webpack bundler. **No `.js` or `.js.map` files are generated on disk** during development.

```bash
# Development mode - runs TypeScript directly (no .js files generated)
npm run start:dev

# Or using ts-node directly
npm run start:ts-node
```

### How It Works

- **Development (`start:dev`)**: Uses NestJS CLI with `--watch` flag, which runs TypeScript files in-memory using webpack. No files are written to disk.
- **Production Build (`build`)**: Compiles TypeScript to JavaScript in the `dist/` folder for deployment.
- **Production Run (`start:prod`)**: Runs the compiled JavaScript from `dist/` folder.

## Build Commands

```bash
# Build for production (generates dist/ folder)
npm run build

# Run production build
npm run start:prod

# Clean build artifacts
npm run clean
```

## TypeScript Configuration

- **`tsconfig.json`**: Base TypeScript configuration for development
- **`tsconfig.build.json`**: Extended configuration for production builds
- **`nest-cli.json`**: NestJS CLI configuration (uses webpack for dev mode)

## Source Maps

Source maps are enabled by default (`"sourceMap": true`). This allows debugging TypeScript code directly even when running compiled JavaScript.

To disable source maps, set `"sourceMap": false` in `tsconfig.json`.

## File Output

- **Development**: No files generated (runs in-memory)
- **Production**: 
  - `dist/**/*.js` - Compiled JavaScript
  - `dist/**/*.js.map` - Source maps
  - `dist/**/*.d.ts` - Type definitions

All compiled files in `dist/` are ignored by git (see `.gitignore`).

## Environment Variables

Create a `.env` file in the `backend/` directory:

```env
PORT=3000
FRONTEND_URL=http://localhost:5173
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRES_IN=7d
```

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```
