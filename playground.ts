import { NasaClient } from './src/index.js';

/**
 * Playground script to test APOD & EPIC services with NasaClient.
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
    console.log('----------------------------------------\n');

    console.log('🌍 Fetching latest natural color images from EPIC (Earth Polychromatic Imaging Camera)...');
    const epicImages = await nasa.epic.getLatestNatural();
    const latestEpic = epicImages[0];

    if (latestEpic) {
      const imageUrl = nasa.epic.getImageUrl(latestEpic, 'natural', 'png');
      console.log('----------------------------------------');
      console.log(`📌 Image ID:    ${latestEpic.identifier}`);
      console.log(`📅 Date:        ${latestEpic.date}`);
      console.log(`📝 Caption:     ${latestEpic.caption}`);
      console.log(`🔗 Earth URL:   ${imageUrl}`);
      console.log('----------------------------------------\n');
    }

    console.log('🚦 Remaining Rate Limit Info:', nasa.rateLimits.getInfo());
  } catch (error) {
    console.error('❌ Request failed:', error);
  }
}

main();
