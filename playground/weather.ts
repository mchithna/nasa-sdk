import { NasaClient } from '../src/index.js';

/**
 * Independent playground test script for DONKI Space Weather Solar Flares service.
 */
(async (): Promise<void> => {
  console.log('🚀 Initializing NASA SDK Client (Space Weather Playground)...');

  const nasa = new NasaClient({
    apiKey: 'DEMO_KEY',
    debug: true,
  });

  // Calculate date range: 30 days ago to today
  const now = new Date();
  const thirtyDaysAgoDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const todayStr = now.toISOString().split('T')[0] ?? '';
  const startDateStr = thirtyDaysAgoDate.toISOString().split('T')[0] ?? '';

  try {
    console.log(`☀️  Fetching Solar Flares (FLRs) from ${startDateStr} to ${todayStr}...`);
    const flrList = await nasa.weather.getFLRs(startDateStr, todayStr);

    console.log('\n----------------------------------------');
    console.log(`📊 Total Solar Flares Detected: ${flrList.length}`);

    const firstFLR = flrList[0];

    if (firstFLR) {
      console.log(`\n📌 Solar Flare ID: ${firstFLR.flrID}`);
      console.log(`⚡ Class Type:     ${firstFLR.classType}`);
      console.log(`⏰ Begin Time:     ${firstFLR.beginTime}`);
      console.log(`🔥 Peak Time:      ${firstFLR.peakTime}`);
      console.log(`📍 Source Location: ${firstFLR.sourceLocation || 'N/A'}`);
      console.log(`🔗 Event Details:  ${firstFLR.link}`);
    } else {
      console.log('ℹ️  No Solar Flare events recorded in the last 30 days.');
    }
    console.log('----------------------------------------\n');

    console.log('🚦 Remaining Rate Limit Info:', nasa.rateLimits.getInfo());
  } catch (error) {
    console.error('❌ Space Weather Solar Flare test failed:', error);
  }
})();
