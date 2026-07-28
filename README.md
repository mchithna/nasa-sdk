# nasa-sdk

[![npm version](https://img.shields.io/npm/v/nasa-sdk.svg)](https://www.npmjs.com/package/nasa-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue.svg)](https://www.typescriptlang.org/)

A modular, strongly-typed, production-ready Node.js API wrapper for official [NASA APIs](https://api.nasa.gov/).

`nasa-sdk` provides an intuitive interface to query NASA's public databases (such as Astronomy Picture of the Day, Mars Rover Photos, Space Weather Database, and more) with automatic rate-limit tracking, robust error handling, and zero external runtime HTTP dependencies.

---

## Features

- ⚡ **Zero External Logic Dependencies:** Built using native Node `fetch` and standard web standards.
- 🛡️ **Strictly Typed:** Full TypeScript interfaces for request parameters and API responses.
- 📚 **Comprehensive JSDoc:** Detailed inline documentation, parameter descriptions, and return types for IDE autocompletion.
- 🚦 **Built-in Rate Limit Tracking:** Inspect remaining API credits and rate limits automatically.
- 🧱 **Modular Architecture:** Instantiate only the service modules you need or use the full suite.

---

## Installation

```bash
npm install nasa-sdk
```

---

## Quick Start

```typescript
import { NasaClient } from 'nasa-sdk';

const nasa = new NasaClient({ apiKey: 'YOUR_NASA_API_KEY' });

// Fetch Astronomy Picture of the Day
const apod = await nasa.apod.getToday();
console.log(apod.title, apod.url);
```

---

## Project Structure

- **Phase 1 (Core Engine):**
  - Custom HTTP client powered by native Node `fetch`
  - Error hierarchy & custom error classes (`NasaApiError`, `NasaRateLimitError`, `NasaValidationError`)
  - Rate limit headers tracking
  - Parameter serialization and query builders
- **Phase 2 (Services):**
  - `ApodService`: Astronomy Picture of the Day
  - `MarsRoverService`: Curiosity, Opportunity, Spirit, and Perseverance photo access
  - `SpaceWeatherService`: DONKI (Database Of Notifications, Knowledge, Information)
  - Additional NASA endpoints...

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
