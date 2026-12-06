import { MongoClient } from 'mongodb';

const DEFAULT_DB_NAME = 'dummyjson_clone';
const COLLECTIONS = ['posts', 'products', 'users', 'recipes'];

// Global cache enables connection reuse across Express requests and Vercel serverless invocations
const globalCache = globalThis.__dummyJsonMongoCache || {
  client: null,
  db: null,
  promise: null,
  indexesReady: false,
  memoryServer: null,
  mode: 'uninitialized',
};

globalThis.__dummyJsonMongoCache = globalCache;

/**
 * Custom error class for database availability issues so middleware can return HTTP 503.
 */
export class DatabaseUnavailableError extends Error {
  constructor(message = 'Database service is currently unavailable') {
    super(message);
    this.name = 'DatabaseUnavailableError';
    this.statusCode = 503;
  }
}

function isPlaceholderUri(uri) {
  if (!uri || typeof uri !== 'string') return true;
  const trimmed = uri.trim();
  return (
    trimmed.length === 0 ||
    trimmed === 'your_mongodb_connection_string' ||
    trimmed.includes('<username>') ||
    trimmed.includes('<password>')
  );
}

async function resolveMongoUri() {
  const configuredUri = process.env.MONGODB_URI;

  if (!isPlaceholderUri(configuredUri)) {
    return { uri: configuredUri.trim(), mode: 'mongodb' };
  }

  // In production or Vercel, never fall back to an in-memory database
  if (
    process.env.NODE_ENV === 'production' ||
    process.env.VERCEL === '1' ||
    process.env.DISABLE_MEMORY_DB === 'true'
  ) {
    throw new DatabaseUnavailableError(
      'MONGODB_URI environment variable is not configured.'
    );
  }

  // Development/preview convenience: spin up a real local mongod instance via mongodb-memory-server
  if (!globalCache.memoryServer) {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    globalCache.memoryServer = await MongoMemoryServer.create({
      instance: {
        dbName: process.env.DB_NAME || DEFAULT_DB_NAME,
      },
    });
  }

  return {
    uri: globalCache.memoryServer.getUri(),
    mode: 'memory-mongod',
  };
}

async function ensureIndexes(db) {
  if (globalCache.indexesReady) return;

  await Promise.all(
    COLLECTIONS.map((name) =>
      db.collection(name).createIndex({ id: 1 }, { unique: true, name: `${name}_id_unique` })
    )
  );

  globalCache.indexesReady = true;
}

async function autoSeedIfEmpty(db) {
  if (globalCache.mode !== 'memory-mongod') return;

  const counts = await Promise.all(
    COLLECTIONS.map((name) => db.collection(name).estimatedDocumentCount())
  );
  const totalDocs = counts.reduce((sum, count) => sum + count, 0);

  if (totalDocs === 0) {
    const { seedAllCollections } = await import('../scripts/seedData.js');
    await seedAllCollections(db);
  }
}

/**
 * Connects once and reuses the existing MongoClient connection.
 */
export async function connectToDatabase() {
  if (globalCache.db && globalCache.client) {
    return { client: globalCache.client, db: globalCache.db };
  }

  if (globalCache.promise) {
    return globalCache.promise;
  }

  globalCache.promise = (async () => {
    try {
      const { uri, mode } = await resolveMongoUri();
      const dbName = process.env.DB_NAME || DEFAULT_DB_NAME;

      const client = new MongoClient(uri, {
        maxPoolSize: 10,
        minPoolSize: 1,
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 5000,
      });

      await client.connect();
      const db = client.db(dbName);

      // Verify connectivity immediately
      await db.command({ ping: 1 });

      globalCache.client = client;
      globalCache.db = db;
      globalCache.mode = mode;

      await ensureIndexes(db);
      await autoSeedIfEmpty(db);

      return { client, db };
    } catch (error) {
      globalCache.promise = null;
      globalCache.client = null;
      globalCache.db = null;
      globalCache.indexesReady = false;

      if (error instanceof DatabaseUnavailableError) {
        throw error;
      }

      throw new DatabaseUnavailableError(
        'Unable to establish a connection to MongoDB.'
      );
    }
  })();

  return globalCache.promise;
}

export async function getDb() {
  const { db } = await connectToDatabase();
  return db;
}

export async function getCollection(name) {
  if (!COLLECTIONS.includes(name)) {
    throw new Error(`Unknown collection: ${name}`);
  }
  const db = await getDb();
  return db.collection(name);
}

/**
 * Checks live MongoDB connectivity using the ping command.
 */
export async function checkDatabaseHealth() {
  const startedAt = performance.now();
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    const latencyMs = Math.round((performance.now() - startedAt) * 100) / 100;
    return {
      connected: true,
      database: db.databaseName,
      latencyMs,
    };
  } catch (error) {
    const latencyMs = Math.round((performance.now() - startedAt) * 100) / 100;
    return {
      connected: false,
      database: process.env.DB_NAME || DEFAULT_DB_NAME,
      latencyMs,
      error: error.message || 'Database ping failed',
    };
  }
}

/**
 * Fetches live document counts across all four resource collections.
 */
export async function getPlatformStats() {
  try {
    const db = await getDb();
    const [posts, products, users, recipes] = await Promise.all([
      db.collection('posts').countDocuments(),
      db.collection('products').countDocuments(),
      db.collection('users').countDocuments(),
      db.collection('recipes').countDocuments(),
    ]);

    return {
      posts,
      products,
      users,
      recipes,
      total: posts + products + users + recipes,
      available: true,
    };
  } catch {
    return {
      posts: 0,
      products: 0,
      users: 0,
      recipes: 0,
      total: 0,
      available: false,
    };
  }
}

export async function closeDatabase() {
  if (globalCache.client) {
    await globalCache.client.close();
    globalCache.client = null;
    globalCache.db = null;
    globalCache.promise = null;
    globalCache.indexesReady = false;
  }
  if (globalCache.memoryServer) {
    await globalCache.memoryServer.stop();
    globalCache.memoryServer = null;
  }
}

export { COLLECTIONS };
