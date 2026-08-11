import { NasaClient } from '../src/index.js';

/**
 * Independent playground test script for DONKI Space Weather service.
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
    console.log(`☀️  Fetching Coronal Mass Ejections (CMEs) from ${startDateStr} to ${todayStr}...`);
    const cmeList = await nasa.weather.getCMEs(startDateStr, todayStr);

    console.log('\n----------------------------------------');
    console.log(`📊 Total Coronal Mass Ejections Detected: ${cmeList.length}`);

    const firstCME = cmeList[0];

    if (firstCME) {
      const primaryAnalysis = firstCME.cmeAnalyses?.find(a => a.isMostAccurate) ?? firstCME.cmeAnalyses?.[0];
      const speedStr = primaryAnalysis?.speed !== undefined && primaryAnalysis?.speed !== null
        ? `${primaryAnalysis.speed} km/s`
        : 'N/A';

      console.log(`\n📌 Activity ID:      ${firstCME.activityID}`);
      console.log(`⏰ Start Time:       ${firstCME.startTime}`);
      console.log(`⚡ Speed:            ${speedStr}`);
      console.log(`📍 Source Location:  ${firstCME.sourceLocation || 'N/A'}`);
      console.log(`📂 Catalog:          ${firstCME.catalog}`);
      console.log(`🔗 Event Details:    ${firstCME.link}`);
    } else {
      console.log('ℹ️  No CME events recorded in the last 30 days.');
    }
    console.log('----------------------------------------\n');

    console.log('🚦 Remaining Rate Limit Info:', nasa.rateLimits.getInfo());
  } catch (error) {
    console.error('❌ Space Weather test failed:', error);
  }
})();
