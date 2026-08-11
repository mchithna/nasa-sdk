import { NasaClient } from '../src/index.js';

/**
 * Independent playground test script for NeoWs Asteroids service.
 */
(async (): Promise<void> => {
  console.log('🚀 Initializing NASA SDK Client (Asteroids Playground)...');

  const nasa = new NasaClient({
    apiKey: 'DEMO_KEY',
    debug: true,
  });

  const today = new Date().toISOString().split('T')[0] ?? '2026-08-11';

  try {
    console.log(`☄️  Fetching Near Earth Asteroid Feed for today (${today})...`);
    const feed = await nasa.asteroids.getFeed(today, today);

    console.log('\n----------------------------------------');
    console.log(`📊 Total Asteroids Passing Earth Today: ${feed.element_count}`);

    const todaysAsteroids = feed.near_earth_objects[today] ?? [];
    const firstAsteroid = todaysAsteroids[0];

    if (firstAsteroid) {
      const approach = firstAsteroid.close_approach_data[0];
      const diameterKm = firstAsteroid.estimated_diameter.kilometers;

      console.log(`\n📌 Featured Asteroid:       ${firstAsteroid.name} (ID: ${firstAsteroid.id})`);
      console.log(`⚠️  Potentially Hazardous:   ${firstAsteroid.is_potentially_hazardous_asteroid ? 'YES 🚨' : 'No 🛡️'}`);
      console.log(`📏 Estimated Diameter:      ${diameterKm.estimated_diameter_min.toFixed(3)} - ${diameterKm.estimated_diameter_max.toFixed(3)} km`);

      if (approach) {
        console.log(`🚀 Relative Velocity:       ${parseFloat(approach.relative_velocity.kilometers_per_second).toFixed(2)} km/s`);
        console.log(`📏 Miss Distance:           ${parseFloat(approach.miss_distance.kilometers).toLocaleString()} km (${parseFloat(approach.miss_distance.lunar).toFixed(2)} Lunar Distances)`);
      }
      console.log(`🔗 JPL Database Entry:      ${firstAsteroid.nasa_jpl_url}`);
    }
    console.log('----------------------------------------\n');

    console.log('🚦 Remaining Rate Limit Info:', nasa.rateLimits.getInfo());
  } catch (error) {
    console.error('❌ Asteroid Feed test failed:', error);
  }
})();
