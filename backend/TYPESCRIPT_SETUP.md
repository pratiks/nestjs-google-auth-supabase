# TypeScript Development Setup

## Overview

This backend is configured to run TypeScript directly during development **without generating any `.js` or `.js.map` files on disk**. Compiled files are only generated when building for production.

## How It Works

### Development Mode (No Files Generated)

When you run:
```bash
npm run start:dev
```

NestJS CLI uses **webpack** internally to:
1. Compile TypeScript in-memory
2. Run the application directly from TypeScript source
3. Watch for file changes and hot-reload
4. **Never write `.js` files to disk**

✅ **Result**: Clean repository with only `.ts` source files.

### Production Build (Files Generated)

When you build for production:
```bash
npm run build
```

TypeScript compiler (`tsc`) generates:
- `dist/**/*.js` - Compiled JavaScript
- `dist/**/*.js.map` - Source maps for debugging
- `dist/**/*.d.ts` - Type definitions

✅ **Result**: Production-ready JavaScript files in `dist/` folder.

## Configuration Files

### `nest-cli.json`
```json
{
  "compilerOptions": {
    "webpack": true  // Uses webpack for in-memory compilation
  }
}
```

### `tsconfig.json`
- Base configuration for development
- Used by IDE and TypeScript language server
- Source maps enabled for debugging

### `tsconfig.build.json`
- Extended configuration for production builds
- Used when running `nest build`
- Outputs to `dist/` folder

## Scripts Explained

| Script | Command | What It Does |
|--------|---------|--------------|
| `start:dev` | `nest start --watch` | Runs TS in-memory, no files generated |
| `start:ts-node` | `ts-node src/main.ts` | Alternative: runs TS directly with ts-node |
| `build` | `nest build` | Compiles TS to JS in `dist/` folder |
| `start:prod` | `node dist/main` | Runs compiled JavaScript |
| `clean` | `rm -rf dist coverage` | Removes build artifacts |

## Source Maps

Source maps are **enabled by default** (`"sourceMap": true`). This allows:
- Debugging TypeScript code in production
- Better error stack traces
- Source mapping in browser dev tools

To disable source maps, set `"sourceMap": false` in `tsconfig.json`.

## Git Ignore

The `.gitignore` file is configured to exclude:
- `backend/dist/` - All compiled output
- `backend/coverage/` - Test coverage reports
- `backend/node_modules/` - Dependencies

✅ **Your repository only contains TypeScript source files.**

## Troubleshooting

### Issue: `.js` files appearing in repository

**Solution**: Make sure you're using `start:dev` for development, not running `tsc` directly.

### Issue: Need to debug production build

**Solution**: Source maps are included in `dist/` folder. Configure your debugger to use them.

### Issue: Want to disable source maps

**Solution**: Set `"sourceMap": false` in `tsconfig.json` or `tsconfig.build.json`.

## Best Practices

1. ✅ Always use `start:dev` for development
2. ✅ Only run `build` when preparing for production
3. ✅ Keep `dist/` in `.gitignore`
4. ✅ Commit only `.ts` source files
5. ✅ Use source maps for production debugging

## Summary

- **Development**: TypeScript runs directly, no `.js` files generated ✅
- **Production**: TypeScript compiles to JavaScript in `dist/` ✅
- **Git**: Only TypeScript source files are tracked ✅
- **Debugging**: Source maps enabled for better debugging ✅

This setup gives you the best of both worlds: clean development experience with TypeScript, and production-ready JavaScript builds.

