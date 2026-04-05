# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn dev        # Start dev server at http://localhost:3000
yarn build      # Production build
yarn start      # Start production server
yarn lint       # Run ESLint
```

No test framework is configured.

## Architecture

Next.js 14 App Router application serving read-only REST API endpoints backed by static JSON files in `/data/`. No database.

**Layer structure** (dependencies flow downward):
1. `src/types/index.ts` — TypeScript interfaces for all data models and API response shapes
2. `src/lib/data.ts` — JSON file readers; one function per query (e.g. `getUserById`, `getPostsByUserId`)
3. `src/lib/api-utils.ts` — Response factories (`createSuccessResponse`, `createNotFoundResponse`, etc.) and `validateId`
4. `src/app/api/` — Route handlers that compose the above

**API routes** (`GET` only):
- `/api/users`, `/api/users/[id]`
- `/api/posts?userId=`, `/api/posts/[id]`
- `/api/comments?postId=`, `/api/comments/[id]`
- `/api/todos?userId=&completed=`, `/api/todos/[id]`

All endpoints return `ApiResponse<T>` or `ApiError` shapes defined in `src/types/index.ts`.

**Frontend** lives under `src/app/frontend/pages/` and uses server components (async functions) that fetch from the JSON data layer directly — not through the API routes.

**Path alias:** `@/*` maps to `src/*`.

Whenver playwright mcp server is used for any frontned changes, make sure to take the screenshots before and after the changes under screenshots folder. The filename for the screenshots should have datetime without any separators to uniquely identify them in the folder.
