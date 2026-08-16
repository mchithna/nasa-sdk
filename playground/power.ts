import { NasaClient } from '../src/index.js';

/**
 * Independent playground test script for NASA POWER Climate & Solar service.
 */
(async (): Promise<void> => {
  console.log('🚀 Initializing NASA SDK Client (POWER Climate Playground)...');

  const nasa = new NasaClient({
    apiKey: 'DEMO_KEY',
    debug: true,
  });

  // Compute yesterday's date formatted as YYYYMMDD
  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const yesterdayStr = yesterday.toISOString().split('T')[0]?.replace(/-/g, '') ?? '';

  // New York City coordinates
  const latitude = 40.7128;
  const longitude = -74.0060;

  try {
    console.log(`🌡️  Fetching daily climate data for New York City (${latitude}, ${longitude}) on ${yesterdayStr}...`);
    const response = await nasa.power.getDailyPointData({
      latitude,
      longitude,
      start: yesterdayStr,
      end: yesterdayStr,
      community: 're',
      parameters: 'T2M,WS10M',
    });

    const paramMeta = response.properties.parameterInformation ?? {};
    const paramData = response.properties.parameter ?? {};

    console.log('\n----------------------------------------');
    console.log(`📊 NASA POWER Header: ${response.header?.title || 'Daily Point Data'}`);
    console.log(`📍 Location:          ${latitude}° N, ${longitude}° W`);
    console.log(`📅 Date Query:        ${response.header?.start} to ${response.header?.end}`);

    const tempVal = paramData.T2M?.[yesterdayStr];
    const tempMeta = paramMeta.T2M;

    const windVal = paramData.WS10M?.[yesterdayStr];
    const windMeta = paramMeta.WS10M;

    console.log('\n📌 Climate Measurements:');

    if (tempVal !== undefined) {
      console.log(`  • ${tempMeta?.longname ?? 'Temperature at 2 Meters'} (T2M): ${tempVal} ${tempMeta?.units ?? '°C'}`);
    } else {
      console.log('  • Temperature (T2M): Data Pending / Processing');
    }

    if (windVal !== undefined) {
      console.log(`  • ${windMeta?.longname ?? 'Wind Speed at 10 Meters'} (WS10M): ${windVal} ${windMeta?.units ?? 'm/s'}`);
    } else {
      console.log('  • Wind Speed (WS10M): Data Pending / Processing');
    }

    console.log('----------------------------------------\n');

    console.log('🚦 Remaining Rate Limit Info:', nasa.rateLimits.getInfo());
  } catch (error) {
    console.error('❌ NASA POWER climate test failed:', error);
  }
})();
