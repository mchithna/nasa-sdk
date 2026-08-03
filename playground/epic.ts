import { NasaClient } from '../src/index.js';

/**
 * Independent playground test script for EPIC (Earth Polychromatic Imaging Camera) service.
 */
(async (): Promise<void> => {
  console.log('🚀 Initializing NASA SDK Client (EPIC Playground)...');

  const nasa = new NasaClient({
    apiKey: 'DEMO_KEY',
    debug: true,
  });

  try {
    console.log('🌍 Fetching latest natural color images from EPIC...');
    const epicImages = await nasa.epic.getLatestNatural();
    const latestEpic = epicImages[0];

    if (latestEpic) {
      const imageUrl = nasa.epic.getImageUrl(latestEpic, 'natural', 'png');
      console.log('\n----------------------------------------');
      console.log(`📌 Image ID:    ${latestEpic.identifier}`);
      console.log(`📅 Date:        ${latestEpic.date}`);
      console.log(`📝 Caption:     ${latestEpic.caption}`);
      console.log(`🔗 Earth URL:   ${imageUrl}`);
      console.log('----------------------------------------\n');
    } else {
      console.log('⚠️ No EPIC images returned.');
    }

    console.log('🚦 Remaining Rate Limit Info:', nasa.rateLimits.getInfo());
  } catch (error) {
    console.error('❌ EPIC test failed:', error);
  }
})();
