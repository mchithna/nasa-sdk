---
name: build-service
description: Standardized workflow to build a NASA API service class in nasa-sdk. Triggered whenever requested to "Build a NASA Service" or create a service module (e.g. ApodService, MarsRoverService).
---

# Building a NASA Service Workflow

Whenever the user asks to **"Build a NASA Service"** (or create/implement a service wrapper for a NASA API endpoint like APOD, Mars Rover Photos, DONKI, etc.), adhere strictly to the following 5-step workflow:

## 1. Create Artifact Plan First (Mandatory)
Before writing or creating any `.ts` files:
- Generate a Markdown Artifact (e.g. `[service_name]_design.md`) in the artifacts directory.
- Map out the full TypeScript interfaces, request parameter options, response data contracts, and public method signatures.

## 2. Define Types
- Create the interface and type definitions in `src/types/[name].types.ts` (e.g., `src/types/apod.types.ts`).
- Strictly type every field, parameter, and return value. The `any` type is strictly forbidden.
- Add comprehensive JSDoc comments to every interface, type property, and option field.

## 3. Create Service Class
- Create the class in `src/services/[name].ts` (e.g., `src/services/ApodService.ts`).
- Inject and use the central `httpClient` instance for all HTTP communications.
- Include thorough JSDoc documentation on the class and every public method, detailing `@param`, `@returns`, and `@throws`.

## 4. Query Builder Integration
- Use the SDK's central `queryBuilder` utility to construct and serialize URL query parameters.
- Never manually concatenate query strings or raw URL strings.

## 5. Expose & Verify
- Export the types and service class through `src/index.ts`.
- Run `npm run build` to verify there are zero TypeScript compilation or type errors.
