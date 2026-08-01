import { NasaClient } from './src/index.js';

/**
 * Playground script to test APOD service with the NasaClient.
 */
async function main(): Promise<void> {
  console.log('🚀 Initializing NASA SDK Client...');

  // Initialize client with NASA's public DEMO_KEY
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
    console.error('❌ Failed to fetch APOD:', error);
  }
}

main();
