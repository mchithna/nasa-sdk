import { NasaClient } from '../src/index.js';

/**
 * Independent playground test script for EONET (Earth Observatory Natural Event Tracker) service.
 */
(async (): Promise<void> => {
  console.log('🚀 Initializing NASA SDK Client (Earth Events Playground)...');

  const nasa = new NasaClient({
    apiKey: 'DEMO_KEY',
    debug: true,
  });

  try {
    console.log('🌍 Fetching open ongoing natural events from NASA EONET v3...');
    const response = await nasa.earthEvents.getEvents({ status: 'open', limit: 5 });

    console.log('\n----------------------------------------');
    console.log(`📊 Total Events Received: ${response.events.length}`);

    const firstEvent = response.events[0];

    if (firstEvent) {
      const primaryCategory = firstEvent.categories[0]?.title ?? 'Uncategorized';
      const firstGeometry = firstEvent.geometry[0];

      console.log(`\n📌 Event Title:   ${firstEvent.title}`);
      console.log(`🏷️  Category:      ${primaryCategory}`);
      console.log(`🆔 Event ID:      ${firstEvent.id}`);
      console.log(`🟢 Status:        ${firstEvent.closed === null ? 'Active / Open' : 'Closed'}`);

      if (firstGeometry) {
        console.log(`📅 Date Tracked:  ${firstGeometry.date}`);
        console.log(`📍 Coordinates:   ${JSON.stringify(firstGeometry.coordinates)}`);
      }

      console.log(`🔗 EONET Link:    ${firstEvent.link}`);
    } else {
      console.log('ℹ️  No open natural events returned.');
    }
    console.log('----------------------------------------\n');

    console.log('🚦 Remaining Rate Limit Info:', nasa.rateLimits.getInfo());
  } catch (error) {
    console.error('❌ Earth Events test failed:', error);
  }
})();
