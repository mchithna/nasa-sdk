# Agent Rules & Guidelines for `nasa-sdk`

Refer to [PROJECT_RULES.md](file:///e:/Projects/nasa-sdk/PROJECT_RULES.md) for full context.

## Mandatory Directives for AI Agent:
1. **Native Node Fetch Only:** All HTTP requests and logic must strictly use native Node.js `fetch` and native web standards. Do not introduce external HTTP libraries like Axios or helper utility libraries like Lodash or Moment.js.
2. **Strict TypeScript:** Every file, function parameter, return type, and interface must be strictly typed. The `any` type is strictly forbidden unless explicitly requested or proved unavoidable.
3. **Comprehensive JSDoc Comments:** Every public class, method, property, interface, and type definition must include thorough JSDoc annotations detailing purpose, `@param`, `@returns`, and `@throws`.
4. **Controlled Incremental Workflow:** Never write unprompted implementation code chunks. Wait for explicit commit instructions from the user.
