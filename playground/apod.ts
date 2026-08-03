import { NasaClient } from '../src/index.js';

/**
 * Independent playground test script for APOD (Astronomy Picture of the Day) service.
 */
(async (): Promise<void> => {
  console.log('🚀 Initializing NASA SDK Client (APOD Playground)...');

  const nasa = new NasaClient({
    apiKey: 'DEMO_KEY',
    debug: true,
  });

  try {
    console.log("🌌 Fetching today's Astronomy Picture of the Day (APOD)...");
    const apod = await nasa.apod.getToday();

    console.log('\n----------------------------------------');
    console.log(`📌 Title:       ${apod.title}`);
    console.log(`📅 Date:        ${apod.date}`);
    console.log(`🔗 Media URL:   ${apod.url}`);
    console.log(`📝 Explanation:\n${apod.explanation}`);
    console.log('----------------------------------------\n');

    console.log('🚦 Remaining Rate Limit Info:', nasa.rateLimits.getInfo());
  } catch (error) {
    console.error('❌ APOD test failed:', error);
  }
})();
