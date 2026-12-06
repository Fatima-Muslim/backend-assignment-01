import 'dotenv/config';
import { closeDatabase, connectToDatabase } from '../config/db.js';
import { seedAllCollections } from './seedData.js';

async function runSeed() {
  const reset = process.argv.includes('--reset');
  console.log(`[seed] Connecting to MongoDB (${reset ? 'reset mode' : 'idempotent upsert mode'})...`);

  try {
    const { db } = await connectToDatabase();
    const summary = await seedAllCollections(db, { reset });

    console.log('[seed] Database seeding complete:');
    for (const [collection, stats] of Object.entries(summary)) {
      console.log(
        `  - ${collection}: ${stats.total} total (${stats.inserted} inserted, ${stats.updated} updated)`
      );
    }
    process.exitCode = 0;
  } catch (error) {
    console.error('[seed] Failed to seed database:', error.message);
    process.exitCode = 1;
  } finally {
    await closeDatabase();
  }
}

runSeed();
