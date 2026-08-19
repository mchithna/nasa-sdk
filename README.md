# nasa-sdk

[![npm version](https://img.shields.io/npm/v/nasa-sdk.svg)](https://www.npmjs.com/package/nasa-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue.svg)](https://www.typescriptlang.org/)

A modular, strongly-typed, production-ready Node.js API wrapper for official [NASA APIs](https://api.nasa.gov/).

`nasa-sdk` provides an intuitive, zero-dependency interface to query NASA's public databases—including Astronomy Picture of the Day, Earth imagery, Near-Earth asteroids, space weather events, global natural disaster tracking, media library archives, solar climate data, and Mars rover photos—with automatic rate-limit tracking, robust error handling, and strict TypeScript types.

---

## ⚡ Features

- 🚀 **Zero Runtime Logic Dependencies:** Powered entirely by native Node.js `fetch` and web standards.
- 🛡️ **100% Strict TypeScript:** Complete typings for all request options, parameters, and API response payloads.
- 📚 **Comprehensive JSDoc Annotations:** Rich docstrings with `@param`, `@returns`, and `@throws` for autocomplete in IDEs.
- 🚦 **Automatic Rate Limit Tracking:** Real-time inspection of API remaining quota via `nasa.rateLimits.getInfo()`.
- 🌐 **Multi-Domain Routing:** Transparently routes requests across `api.nasa.gov`, `images-api.nasa.gov`, `eonet.gsfc.nasa.gov`, and `power.larc.nasa.gov`.
- ⚠️ **Structured Error Handling:** Clean exception hierarchy distinguishing HTTP errors, rate limits, and client input validation errors.

---

## 📦 Installation

```bash
npm install nasa-sdk
```

---

## 🚀 Quick Start

```typescript
import { NasaClient } from 'nasa-sdk';

// Initialize with your NASA API key (defaults to 'DEMO_KEY')
const nasa = new NasaClient({ apiKey: 'YOUR_NASA_API_KEY' });

// Fetch today's Astronomy Picture of the Day
const apod = await nasa.apod.getToday();
console.log(apod.title, apod.url);

// Check remaining rate limits
console.log(nasa.rateLimits.getInfo());
```

---

## 🛰️ Services Reference

`nasa-sdk` organizes NASA's APIs into specialized service instances accessible directly on the `NasaClient`:

| Service | Namespace | API Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **APOD** | `nasa.apod` | `/planetary/apod` | Astronomy Picture of the Day |
| **EPIC** | `nasa.epic` | `/EPIC/api/*` | Earth Polychromatic Imaging Camera imagery & metadata |
| **NeoWs** | `nasa.asteroids` | `/neo/rest/v1/*` | Near Earth Object asteroid feeds & JPL lookup |
| **DONKI** | `nasa.weather` | `/DONKI/*` | Space Weather Database (Coronal Mass Ejections & Geomagnetic Storms) |
| **EONET v3** | `nasa.earthEvents` | `eonet.gsfc.nasa.gov` | Real-time global natural disaster & environmental event tracking |
| **Media Library** | `nasa.media` | `images-api.nasa.gov` | NASA Image and Video Library search & asset manifests |
| **POWER** | `nasa.power` | `power.larc.nasa.gov` | Prediction Of Worldwide Energy Resources (solar & meteorology climate data) |
| **Mars Rovers** | `nasa.marsRovers` | `/mars-photos/api/v1/*` | Mars rover photos (*Curiosity*, *Opportunity*, *Spirit*, *Perseverance*) & manifests |

---

## 📖 Usage Examples

### 1. APOD (Astronomy Picture of the Day)
```typescript
// Fetch APOD by specific date
const apodDate = await nasa.apod.getByDate('2023-12-25');

// Fetch a range of APOD entries
const apodRange = await nasa.apod.getDateRange('2023-12-01', '2023-12-07');

// Fetch 5 random APOD images
const randomApods = await nasa.apod.getRandom(5);
```

### 2. EPIC (Earth Imagery from L1 Orbit)
```typescript
// Get latest natural color Earth images metadata from DSCOVR satellite
const latestNatural = await nasa.epic.getLatestNatural();
console.log(latestNatural[0].caption, latestNatural[0].date);

// Build direct image URL for an EPIC record
const imageUrl = nasa.epic.getImageUrl(latestNatural[0], 'png', 'natural');
```

### 3. NeoWs (Near Earth Object Asteroid Feed)
```typescript
// Query asteroids making close approach to Earth today
const feed = await nasa.asteroids.getFeed('2026-08-11', '2026-08-11');
console.log(`Total asteroids today: ${feed.element_count}`);

// Get detailed JPL orbital data for an asteroid by ID
const asteroid = await nasa.asteroids.getAsteroid('3542519');
```

### 4. DONKI (Space Weather Database)
```typescript
// Query Coronal Mass Ejection (CME) solar explosions from the past 30 days
const cmeList = await nasa.weather.getCMEs('2026-07-12', '2026-08-11');
console.log(`First CME Speed: ${cmeList[0]?.cmeAnalyses?.[0]?.speed} km/s`);

// Query Geomagnetic Storms (GST)
const gstList = await nasa.weather.getGSTs('2026-07-01', '2026-08-11');
```

### 5. EONET (Global Natural Event Tracker)
```typescript
// Fetch active ongoing natural disasters (wildfires, severe storms, volcanoes)
const openEvents = await nasa.earthEvents.getEvents({ status: 'open', limit: 10 });

openEvents.events.forEach(event => {
  console.log(`[${event.categories[0]?.title}] ${event.title}`);
});
```

### 6. NASA Image and Video Library
```typescript
// Search NASA's public media archive for images
const searchResults = await nasa.media.search({
  q: 'Apollo 11',
  media_type: 'image',
});
console.log(searchResults.collection.items[0].data[0].title);

// Get direct download asset links (.mp4, .jpg, .mp3, etc.) for a NASA ID
const assets = await nasa.media.getAsset('PIA12345');
```

### 7. NASA POWER (Solar & Climate Data)
```typescript
// Fetch daily temperature (T2M) and wind speed (WS10M) for New York City
const climateData = await nasa.power.getDailyPointData({
  latitude: 40.7128,
  longitude: -74.0060,
  start: '20260801',
  end: '20260810',
  community: 're',
  parameters: ['T2M', 'WS10M'],
});
```

### 8. Mars Rover Photos
```typescript
// Fetch Curiosity rover photos taken on Sol 1000
const photos = await nasa.marsRovers.getPhotos('curiosity', { sol: 1000, camera: 'navcam' });

// Get rover mission status manifest
const manifest = await nasa.marsRovers.getManifest('curiosity');
```

---

## 🚦 Rate Limit Tracking

`nasa-sdk` inspects HTTP response headers (`X-RateLimit-Limit`, `X-RateLimit-Remaining`) automatically on every request:

```typescript
const info = nasa.rateLimits.getInfo();

console.log(info);
// {
//   limit: 1000,
//   remaining: 994,
//   reset: null
// }
```

---

## ⚠️ Error Handling

`nasa-sdk` exports dedicated error classes to catch failures cleanly:

```typescript
import {
  NasaApiError,
  NasaRateLimitError,
  NasaValidationError
} from 'nasa-sdk';

try {
  await nasa.apod.getByDate('invalid-date');
} catch (error) {
  if (error instanceof NasaValidationError) {
    console.error(`Invalid client input: ${error.paramName} - ${error.message}`);
  } else if (error instanceof NasaRateLimitError) {
    console.error(`API rate limit exceeded!`);
  } else if (error instanceof NasaApiError) {
    console.error(`NASA API returned HTTP ${error.statusCode}: ${error.message}`);
  }
}
```

---

## 🧪 Playground Test Scripts

You can run isolated execution scripts for each service in the `playground/` directory:

```bash
npm run playground:apod         # Test APOD
npm run playground:epic         # Test EPIC Earth Imagery
npm run playground:asteroids    # Test NeoWs Asteroids
npm run playground:weather      # Test DONKI Space Weather
npm run playground:earthEvents  # Test EONET Natural Events
npm run playground:media        # Test Media Library
npm run playground:power        # Test POWER Climate Data
npm run playground:mars         # Test Mars Rover Photos
```

---

## 🛠️ Building & Development

```bash
# Type check without emitting
npm run type-check

# Build TypeScript to dist/
npm run build
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
