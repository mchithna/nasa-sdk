import { NasaClient } from '../src/index.js';

/**
 * Independent playground test script for Mars Rover Photos service.
 */
(async (): Promise<void> => {
  console.log('🚀 Initializing NASA SDK Client (Mars Rover Playground)...');

  const nasa = new NasaClient({
    apiKey: 'DEMO_KEY',
    debug: true,
  });

  try {
    console.log("🔴 Fetching photos from Curiosity rover on Sol 1000...");
    const photos = await nasa.marsRovers.getPhotos('curiosity', { sol: 1000 });
    const firstPhoto = photos[0];

    if (firstPhoto) {
      console.log('\n----------------------------------------');
      console.log(`📌 Photo ID:     ${firstPhoto.id}`);
      console.log(`🤖 Rover Name:   ${firstPhoto.rover.name}`);
      console.log(`📷 Camera:       ${firstPhoto.camera.full_name} (${firstPhoto.camera.name})`);
      console.log(`📅 Earth Date:   ${firstPhoto.earth_date} (Sol ${firstPhoto.sol})`);
      console.log(`🔗 Image URL:    ${firstPhoto.img_src}`);
      console.log('----------------------------------------\n');
    } else {
      console.log('⚠️ No photos found for Curiosity on Sol 1000.');
    }

    console.log('🚦 Remaining Rate Limit Info:', nasa.rateLimits.getInfo());
  } catch (error) {
    console.error('❌ Mars Rover test failed:', error);
  }
})();
