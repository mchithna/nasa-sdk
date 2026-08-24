import { NasaClient } from '../src/index.js';

/**
 * Independent playground test script for NASA JPL Solar System Dynamics (SSD) service.
 */
(async (): Promise<void> => {
  console.log('🚀 Initializing NASA SDK Client (JPL SSD Playground)...');

  const nasa = new NasaClient({
    apiKey: 'DEMO_KEY',
    debug: true,
  });

  try {
    console.log("☄️  Fetching small-body close approaches for January 2025 (within 10 Lunar Distances)...");
    const response = await nasa.ssd.getCloseApproaches({
      dateMin: '2025-01-01',
      dateMax: '2025-01-31',
      distMax: '10LD',
    });

    const totalCount = response.count;
    const fields = response.fields ?? [];
    const rows = response.data ?? [];

    console.log('\n----------------------------------------');
    console.log(`📊 Total Close Approaches Found: ${totalCount}`);

    const firstRow = rows[0];

    if (firstRow) {
      const desIndex = fields.indexOf('des');
      const distIndex = fields.indexOf('dist');
      const cdIndex = fields.indexOf('cd');
      const vRelIndex = fields.indexOf('v_rel');

      const designation = desIndex !== -1 ? firstRow[desIndex] : firstRow[0];
      const missDistance = distIndex !== -1 ? firstRow[distIndex] : firstRow[4];
      const approachDate = cdIndex !== -1 ? firstRow[cdIndex] : 'N/A';
      const relativeVelocity = vRelIndex !== -1 ? `${firstRow[vRelIndex]} km/s` : 'N/A';

      console.log(`\n📌 Designation:      ${designation}`);
      console.log(`📏 Miss Distance:    ${missDistance} AU`);
      console.log(`📅 Approach Date:    ${approachDate}`);
      console.log(`🚀 Relative Velocity: ${relativeVelocity}`);
    } else {
      console.log('ℹ️  No close approach records returned matching parameters.');
    }
    console.log('----------------------------------------\n');

    console.log('🚦 Remaining Rate Limit Info:', nasa.rateLimits.getInfo());
  } catch (error) {
    console.error('❌ JPL SSD close approach test failed:', error);
  }
})();
