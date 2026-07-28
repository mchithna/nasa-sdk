# NASA SDK (`nasa-sdk`) Project Context & Rules

## Project Goal
`nasa-sdk` is a comprehensive, production-ready open-source NPM package that allows developers to easily query NASA databases (such as APOD, Mars Rovers, Space Weather, etc.) without manually managing URLs, fetch requests, or API keys.

## Tech Stack
- **Runtime / Platform:** Node.js
- **Type System:** Strict TypeScript
- **Module Support:** ESModules / CommonJS hybrid build
- **HTTP Client:** Native Node `fetch` API (no external HTTP libraries like Axios)

## Project Architecture & Roadmap
1. **Phase 1: Core Engine**
   - Robust HTTP client
   - Custom error handling & custom error classes
   - Rate limit tracking
   - Query parameter builders & serialization
2. **Phase 2: API Service Classes**
   - Individual NASA API service implementations (e.g., `ApodService`, `MarsRoverService`, etc.)

## Strict Coding Directives
1. **Strict TypeScript:** All code must be strictly typed. The `any` type is strictly forbidden unless absolutely unavoidable.
2. **Comprehensive JSDoc Documentation:** All public classes, methods, properties, interfaces, and types must have comprehensive JSDoc comments.
3. **Zero Logic Dependencies:** Do not use external dependencies for logic (e.g., no Axios, no Lodash, no Moment.js). Rely strictly on modern native JavaScript and Node.js built-in features.
4. **Controlled Incremental Implementation:** Do not write large chunks of code unprompted. Wait for specific commit instructions.
