import { Router } from 'express';
import { checkDatabaseHealth, getPlatformStats } from '../config/db.js';
import { resolveBaseUrl } from '../utils/baseUrl.js';
import { DEFAULT_LIMIT, MAX_LIMIT } from '../utils/pagination.js';
import postRoutes from './postRoutes.js';
import productRoutes from './productRoutes.js';
import recipeRoutes from './recipeRoutes.js';
import userRoutes from './userRoutes.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const baseUrl = resolveBaseUrl(req);
    const stats = await getPlatformStats();

    res.status(200).json({
      name: 'DummyJSON Clone API',
      description: 'Free RESTful mock data API backed by MongoDB and Express.',
      baseUrl: `${baseUrl}/api`,
      documentation: `${baseUrl}/docs`,
      pagination: {
        defaultLimit: DEFAULT_LIMIT,
        maxLimit: MAX_LIMIT,
        defaultSkip: 0,
      },
      collections: {
        posts: stats.posts,
        products: stats.products,
        users: stats.users,
        recipes: stats.recipes,
      },
      endpoints: [
        { method: 'GET', path: '/api/posts', description: 'Get paginated list of posts' },
        { method: 'GET', path: '/api/posts/:id', description: 'Get a single post by numeric ID' },
        { method: 'GET', path: '/api/products', description: 'Get paginated list of products' },
        { method: 'GET', path: '/api/products/:id', description: 'Get a single product by numeric ID' },
        { method: 'GET', path: '/api/users', description: 'Get paginated list of users' },
        { method: 'GET', path: '/api/users/:id', description: 'Get a single user by numeric ID' },
        { method: 'GET', path: '/api/recipes', description: 'Get paginated list of recipes' },
        { method: 'GET', path: '/api/recipes/:id', description: 'Get a single recipe by numeric ID' },
        { method: 'GET', path: '/api/health', description: 'Verify API and MongoDB connectivity' },
      ],
    });
  } catch (error) {
    next(error);
  }
});

router.get('/health', async (_req, res) => {
  const dbHealth = await checkDatabaseHealth();
  const statusCode = dbHealth.connected ? 200 : 503;

  res.status(statusCode).json({
    status: dbHealth.connected ? 'ok' : 'unavailable',
    database: dbHealth.connected ? 'connected' : 'disconnected',
    dbName: dbHealth.database,
    latencyMs: dbHealth.latencyMs,
    timestamp: new Date().toISOString(),
    ...(dbHealth.connected ? {} : { message: dbHealth.error || 'Database unreachable' }),
  });
});

router.use('/posts', postRoutes);
router.use('/products', productRoutes);
router.use('/users', userRoutes);
router.use('/recipes', recipeRoutes);

export default router;
