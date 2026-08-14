import { NasaClient } from '../src/index.js';

/**
 * Independent playground test script for NASA Image and Video Library Media service.
 */
(async (): Promise<void> => {
  console.log('🚀 Initializing NASA SDK Client (Media Library Playground)...');

  const nasa = new NasaClient({
    apiKey: 'DEMO_KEY',
    debug: true,
  });

  try {
    console.log("🔍 Searching NASA Image and Video Library for 'Apollo 11' images...");
    const response = await nasa.media.search({
      q: 'Apollo 11',
      media_type: 'image',
    });

    const totalHits = response.collection.metadata?.total_hits ?? 0;
    const items = response.collection.items ?? [];

    console.log('\n----------------------------------------');
    console.log(`📊 Total Search Results Found: ${totalHits.toLocaleString()}`);

    const firstItem = items[0];

    if (firstItem && firstItem.data && firstItem.data.length > 0) {
      const mediaData = firstItem.data[0];
      const previewLink = firstItem.links?.[0]?.href;

      if (mediaData) {
        console.log(`\n📌 Title:         ${mediaData.title}`);
        console.log(`🆔 NASA ID:       ${mediaData.nasa_id}`);
        console.log(`📅 Date Created:  ${mediaData.date_created}`);
        console.log(`🏛️  NASA Center:   ${mediaData.center || 'N/A'}`);

        if (previewLink) {
          console.log(`🖼️  Preview Link:  ${previewLink}`);
        }
      }
    } else {
      console.log('ℹ️  No media items found matching query.');
    }
    console.log('----------------------------------------\n');

    console.log('🚦 Remaining Rate Limit Info:', nasa.rateLimits.getInfo());
  } catch (error) {
    console.error('❌ Media Library search test failed:', error);
  }
})();
