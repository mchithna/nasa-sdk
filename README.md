# 🚀 nasa-sdk

[![npm version](https://img.shields.io/npm/v/nasa-sdk.svg?style=flat-square)](https://www.npmjs.com/package/nasa-sdk)
[![TypeScript](https://img.shields.io/badge/%3C%2F%3E-TypeScript-%230074c1.svg?style=flat-square)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![Build Status](https://img.shields.io/github/actions/workflow/status/mchithna/nasa-sdk/ci.yml?branch=main&style=flat-square)](https://github.com/mchithna/nasa-sdk/actions)

A modular, strictly-typed, and zero-dependency Node.js API wrapper for official NASA APIs. Built for modern JavaScript and TypeScript projects.

---

## ✨ Features

- **Zero Dependencies:** Built entirely on native Node.js web standards (`fetch`, `URLSearchParams`). No Axios, no Lodash, no bloat.
- **Strictly Typed:** 100% TypeScript coverage. Extensive interfaces for all requests, responses, and API payloads. Zero `any` types.
- **Comprehensive API Coverage:** Supports 10 distinct NASA API services across multiple subdomains.
- **Smart Rate Limiting:** Automatically tracks and exposes your remaining NASA API rate limits.
- **Multi-Host Routing:** Seamlessly handles requests across `api.nasa.gov`, `images-api.nasa.gov`, `eonet.gsfc.nasa.gov`, `power.larc.nasa.gov`, and `ssd-api.jpl.nasa.gov`.
- **Detailed JSDoc:** Built-in documentation for every class, method, and property.

---

## 📦 Installation

Install the package via npm:

```bash
npm install nasa-sdk
```

---

## 🚀 Quick Start

Initialize the `NasaClient` with your API key (or use `'DEMO_KEY'`) and start making requests.

```typescript
import { NasaClient } from 'nasa-sdk';

async function fetchAstronomyPicture() {
  // Initialize the client
  const nasa = new NasaClient({
    apiKey: 'DEMO_KEY', // Replace with your actual NASA API key
    debug: true,        // Optional: logs request URLs to console
  });

  try {
    // Fetch today's Astronomy Picture of the Day
    const apod = await nasa.apod.getToday();
    
    console.log(`Title: ${apod.title}`);
    console.log(`Image URL: ${apod.url}`);
    console.log(`Explanation: ${apod.explanation}`);
    
    // Check your remaining rate limit
    console.log('Rate Limit Info:', nasa.rateLimits.getInfo());
  } catch (error) {
    console.error('Failed to fetch APOD:', error);
  }
}

fetchAstronomyPicture();
```

---

## 🛰️ Supported APIs

The SDK provides organized namespaces for 10 distinct NASA data services:

| Namespace | Service Name | Endpoints Covered |
| :--- | :--- | :--- |
| `nasa.apod` | **Astronomy Picture of the Day** | Images, videos, and daily metadata. |
| `nasa.epic` | **EPIC Earth Imagery** | Natural & enhanced color Earth images from DSCOVR. |
| `nasa.asteroids` | **NeoWs (Near Earth Objects)** | Asteroid feeds and JPL database lookups. |
| `nasa.weather` | **DONKI Space Weather** | Solar Flares (FLR), CMEs, Solar Energetic Particles (SEP), etc. |
| `nasa.earthEvents`| **EONET v3** | Natural disaster and environmental event tracking. |
| `nasa.media` | **NASA Image and Video Library** | Search and asset downloads for NASA's media archive. |
| `nasa.power` | **POWER Climate Data** | Daily point climate and solar data for renewable energy. |
| `nasa.techport` | **NASA TechPort** | Technology project tracking and details. |
| `nasa.ssd` | **JPL Solar System Dynamics** | Close-approach trajectories (CAD) and Sentry impact risks. |
| `nasa.marsRovers`| **Mars Rover Photos** | Curated image feeds and rover camera manifests. |

---

## 🛡️ Error Handling

The SDK provides custom error classes to help you gracefully handle API failures and input validation issues:

- `NasaError`: The base class for all SDK-specific errors.
- `NasaApiError`: Thrown when the NASA API returns a non-2xx status code. Includes `statusCode`, `endpoint`, and the parsed `responseBody`.
- `NasaRateLimitError`: Thrown specifically when you receive a 429 status code (API rate limit exceeded).
- `NasaValidationError`: Thrown when invalid parameters (like malformed dates or negative limits) are passed to a service method before the HTTP request is made.

```typescript
import { NasaApiError, NasaValidationError } from 'nasa-sdk';

try {
  await nasa.apod.getByDate('invalid-date-format');
} catch (error) {
  if (error instanceof NasaValidationError) {
    console.error(`Validation failed for ${error.paramName}: ${error.message}`);
  } else if (error instanceof NasaApiError) {
    console.error(`API Error ${error.statusCode}:`, error.responseBody);
  }
}
```

---

## 🧪 Local Testing / Playground

The repository includes a suite of standalone test scripts to easily experiment with each API service. Clone the repo, install dev dependencies, and use the npm scripts:

```bash
# Install dependencies
npm install

# Run individual playground scripts
npm run playground:apod         # APOD service
npm run playground:epic         # EPIC Earth Imagery
npm run playground:asteroids    # NeoWs Asteroid Feed
npm run playground:weather      # DONKI Space Weather
npm run playground:earthEvents  # EONET Natural Event Tracker
npm run playground:media        # NASA Image & Video Library
npm run playground:power        # NASA POWER Climate Data
npm run playground:techport     # NASA TechPort Projects
npm run playground:ssd          # JPL Solar System Dynamics
npm run playground:mars         # Mars Rover Photos
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
