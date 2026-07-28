# Project Rules & Context for nasa-sdk

Refer to [PROJECT_RULES.md](file:///e:/Projects/nasa-sdk/PROJECT_RULES.md) for full context.

## Core Rules:
1. Strict TypeScript everywhere. No `any` unless absolutely unavoidable.
2. Comprehensive JSDoc comments for all public classes, methods, and types.
3. Zero external dependencies for logic (no Axios, Lodash, Moment.js, etc.). Use native Node features (e.g., native `fetch`).
4. Controlled incremental development. Follow user instructions step-by-step without writing unprompted code chunks.
