import { NasaClient } from '../src/index.js';

/**
 * Independent playground test script for NASA TechPort Technology Projects service.
 */
(async (): Promise<void> => {
  console.log('🚀 Initializing NASA SDK Client (TechPort Projects Playground)...');

  const nasa = new NasaClient({
    apiKey: 'DEMO_KEY',
    debug: true,
  });

  try {
    console.log("🛠️  Fetching NASA TechPort projects updated since '2024-01-01'...");
    const projectsList = await nasa.techport.getProjects('2024-01-01');

    const projects = projectsList.projects ?? [];
    const totalCount = projectsList.totalCount ?? projects.length;

    console.log('\n----------------------------------------');
    console.log(`📊 Total NASA Projects Returned: ${totalCount.toLocaleString()}`);

    const firstProjectSummary = projects[0];

    if (firstProjectSummary) {
      console.log(`\n🔍 Fetching details for project ID: ${firstProjectSummary.id}...`);
      const projectData = await nasa.techport.getProject(firstProjectSummary.id);
      const details = projectData.project;

      if (details) {
        console.log(`\n📌 Project Title:       ${details.title}`);
        console.log(`🆔 Project ID:          ${details.id}`);
        console.log(`📅 Last Updated:        ${details.lastUpdated || firstProjectSummary.lastUpdated}`);
        console.log(`🚦 Status:              ${details.statusDescription || 'N/A'}`);
        console.log(`🏛️  Lead Organization:   ${details.leadOrganization?.name || 'N/A'}`);
        if (details.acronym) {
          console.log(`🏷️  Acronym:             ${details.acronym}`);
        }
      }
    } else {
      console.log('ℹ️  No projects returned for date filter.');
    }
    console.log('----------------------------------------\n');

    console.log('🚦 Remaining Rate Limit Info:', nasa.rateLimits.getInfo());
  } catch (error) {
    console.error('❌ TechPort project test failed:', error);
  }
})();
