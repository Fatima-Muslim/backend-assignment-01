import { Router } from 'express';
import { checkDatabaseHealth, getDb, getPlatformStats } from '../config/db.js';
import { seedAllCollections } from '../scripts/seedData.js';
import { resolveBaseUrl } from '../utils/baseUrl.js';
import { DEFAULT_LIMIT, MAX_LIMIT } from '../utils/pagination.js';

const router = Router();

async function getSampleDocuments() {
  try {
    const db = await getDb();
    const [post, product, user, recipe] = await Promise.all([
      db.collection('posts').findOne({}, { sort: { id: 1 } }),
      db.collection('products').findOne({}, { sort: { id: 1 } }),
      db.collection('users').findOne({}, { sort: { id: 1 } }),
      db.collection('recipes').findOne({}, { sort: { id: 1 } }),
    ]);

    return {
      post,
      product,
      user,
      recipe,
    };
  } catch {
    return {
      post: null,
      product: null,
      user: null,
      recipe: null,
    };
  }
}

function buildDocsModel(baseUrl, stats, samples) {
  const formatCollectionSample = (key, doc, total) => {
    if (!doc) {
      return JSON.stringify(
        {
          [key]: [],
          total: 0,
          skip: 0,
          limit: 10,
        },
        null,
        2
      );
    }
    return JSON.stringify(
      {
        [key]: [doc],
        total,
        skip: 0,
        limit: 10,
      },
      null,
      2
    );
  };

  const formatSingleSample = (doc, fallbackMessage) => {
    if (!doc) {
      return JSON.stringify({ message: fallbackMessage, status: 404 }, null, 2);
    }
    return JSON.stringify(doc, null, 2);
  };

  return {
    categories: [
      {
        id: 'posts',
        name: 'Posts',
        summary: 'Blog articles, developer notes, tags, reaction counts, and view metrics.',
        count: stats.posts,
        endpoints: [
          {
            id: 'posts-list',
            title: 'Get all posts',
            method: 'GET',
            path: '/api/posts',
            fullUrl: `${baseUrl}/api/posts`,
            description: 'Retrieve a paginated list of posts sorted by numeric ID.',
            type: 'collection',
            defaultLimit: 10,
            defaultSkip: 0,
            params: [
              { name: 'limit', location: 'query', type: 'Number', defaultVal: String(DEFAULT_LIMIT), description: `Number of records returned (1–${MAX_LIMIT})` },
              { name: 'skip', location: 'query', type: 'Number', defaultVal: '0', description: 'Number of records to skip for offset pagination' },
            ],
            jsExample: `const response = await fetch('${baseUrl}/api/posts?limit=10&skip=0');\nconst data = await response.json();\nconsole.log(data);`,
            sampleResponse: formatCollectionSample('posts', samples.post, stats.posts),
          },
          {
            id: 'posts-single',
            title: 'Get a single post',
            method: 'GET',
            path: '/api/posts/:id',
            fullUrl: `${baseUrl}/api/posts/1`,
            description: 'Fetch a single post document by its unique numeric identifier.',
            type: 'single',
            defaultId: 1,
            params: [
              { name: 'id', location: 'path', type: 'Number', defaultVal: '1', description: 'Positive integer ID of the post to retrieve' },
            ],
            jsExample: `const response = await fetch('${baseUrl}/api/posts/1');\nconst post = await response.json();\nconsole.log(post);`,
            sampleResponse: formatSingleSample(samples.post, 'Post with ID 1 not found'),
          },
        ],
      },
      {
        id: 'products',
        name: 'Products',
        summary: 'E-commerce catalog records with pricing, discounts, SKUs, stock, and ratings.',
        count: stats.products,
        endpoints: [
          {
            id: 'products-list',
            title: 'Get all products',
            method: 'GET',
            path: '/api/products',
            fullUrl: `${baseUrl}/api/products`,
            description: 'Retrieve a paginated list of catalog products from MongoDB.',
            type: 'collection',
            defaultLimit: 10,
            defaultSkip: 0,
            params: [
              { name: 'limit', location: 'query', type: 'Number', defaultVal: String(DEFAULT_LIMIT), description: `Number of records returned (1–${MAX_LIMIT})` },
              { name: 'skip', location: 'query', type: 'Number', defaultVal: '0', description: 'Number of records to skip for offset pagination' },
            ],
            jsExample: `const response = await fetch('${baseUrl}/api/products?limit=10&skip=0');\nconst data = await response.json();\nconsole.log(data);`,
            sampleResponse: formatCollectionSample('products', samples.product, stats.products),
          },
          {
            id: 'products-single',
            title: 'Get a single product',
            method: 'GET',
            path: '/api/products/:id',
            fullUrl: `${baseUrl}/api/products/1`,
            description: 'Fetch a single product record by its unique numeric identifier.',
            type: 'single',
            defaultId: 1,
            params: [
              { name: 'id', location: 'path', type: 'Number', defaultVal: '1', description: 'Positive integer ID of the product to retrieve' },
            ],
            jsExample: `const response = await fetch('${baseUrl}/api/products/1');\nconst product = await response.json();\nconsole.log(product);`,
            sampleResponse: formatSingleSample(samples.product, 'Product with ID 1 not found'),
          },
        ],
      },
      {
        id: 'users',
        name: 'Users',
        summary: 'Structured user profiles with address, company department, and role metadata.',
        count: stats.users,
        endpoints: [
          {
            id: 'users-list',
            title: 'Get all users',
            method: 'GET',
            path: '/api/users',
            fullUrl: `${baseUrl}/api/users`,
            description: 'Retrieve a paginated list of user profiles.',
            type: 'collection',
            defaultLimit: 10,
            defaultSkip: 0,
            params: [
              { name: 'limit', location: 'query', type: 'Number', defaultVal: String(DEFAULT_LIMIT), description: `Number of records returned (1–${MAX_LIMIT})` },
              { name: 'skip', location: 'query', type: 'Number', defaultVal: '0', description: 'Number of records to skip for offset pagination' },
            ],
            jsExample: `const response = await fetch('${baseUrl}/api/users?limit=10&skip=0');\nconst data = await response.json();\nconsole.log(data);`,
            sampleResponse: formatCollectionSample('users', samples.user, stats.users),
          },
          {
            id: 'users-single',
            title: 'Get a single user',
            method: 'GET',
            path: '/api/users/:id',
            fullUrl: `${baseUrl}/api/users/1`,
            description: 'Fetch a single user profile by its unique numeric identifier.',
            type: 'single',
            defaultId: 1,
            params: [
              { name: 'id', location: 'path', type: 'Number', defaultVal: '1', description: 'Positive integer ID of the user to retrieve' },
            ],
            jsExample: `const response = await fetch('${baseUrl}/api/users/1');\nconst user = await response.json();\nconsole.log(user);`,
            sampleResponse: formatSingleSample(samples.user, 'User with ID 1 not found'),
          },
        ],
      },
      {
        id: 'recipes',
        name: 'Recipes',
        summary: 'Culinary recipes with ingredient arrays, preparation steps, timings, and calories.',
        count: stats.recipes,
        endpoints: [
          {
            id: 'recipes-list',
            title: 'Get all recipes',
            method: 'GET',
            path: '/api/recipes',
            fullUrl: `${baseUrl}/api/recipes`,
            description: 'Retrieve a paginated list of culinary recipes.',
            type: 'collection',
            defaultLimit: 10,
            defaultSkip: 0,
            params: [
              { name: 'limit', location: 'query', type: 'Number', defaultVal: String(DEFAULT_LIMIT), description: `Number of records returned (1–${MAX_LIMIT})` },
              { name: 'skip', location: 'query', type: 'Number', defaultVal: '0', description: 'Number of records to skip for offset pagination' },
            ],
            jsExample: `const response = await fetch('${baseUrl}/api/recipes?limit=10&skip=0');\nconst data = await response.json();\nconsole.log(data);`,
            sampleResponse: formatCollectionSample('recipes', samples.recipe, stats.recipes),
          },
          {
            id: 'recipes-single',
            title: 'Get a single recipe',
            method: 'GET',
            path: '/api/recipes/:id',
            fullUrl: `${baseUrl}/api/recipes/1`,
            description: 'Fetch a single recipe record by its unique numeric identifier.',
            type: 'single',
            defaultId: 1,
            params: [
              { name: 'id', location: 'path', type: 'Number', defaultVal: '1', description: 'Positive integer ID of the recipe to retrieve' },
            ],
            jsExample: `const response = await fetch('${baseUrl}/api/recipes/1');\nconst recipe = await response.json();\nconsole.log(recipe);`,
            sampleResponse: formatSingleSample(samples.recipe, 'Recipe with ID 1 not found'),
          },
        ],
      },
    ],
  };
}

router.get('/', async (req, res, next) => {
  try {
    const baseUrl = resolveBaseUrl(req);
    const [stats, health] = await Promise.all([
      getPlatformStats(),
      checkDatabaseHealth(),
    ]);

    const categories = [
      {
        slug: 'posts',
        name: 'Posts',
        count: stats.posts,
        description: 'Articles with tags, view counts, user references, and reaction metrics.',
        endpoints: ['/api/posts', '/api/posts/:id'],
      },
      {
        slug: 'products',
        name: 'Products',
        count: stats.products,
        description: 'Catalog items featuring pricing, discount percentages, SKUs, and stock status.',
        endpoints: ['/api/products', '/api/products/:id'],
      },
      {
        slug: 'users',
        name: 'Users',
        count: stats.users,
        description: 'Developer profiles containing contact details, addresses, and company roles.',
        endpoints: ['/api/users', '/api/users/:id'],
      },
      {
        slug: 'recipes',
        name: 'Recipes',
        count: stats.recipes,
        description: 'Structured culinary entries with ingredients, instructions, and prep times.',
        endpoints: ['/api/recipes', '/api/recipes/:id'],
      },
    ];

    res.render('pages/home', {
      title: 'DummyJSON Clone — Free Mock REST API for Development & Testing',
      description: 'Explore a production-ready mock REST API backed by MongoDB and Express for testing applications and building frontend prototypes.',
      baseUrl,
      activeNav: 'home',
      stats,
      health,
      categories,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/about', async (req, res, next) => {
  try {
    const baseUrl = resolveBaseUrl(req);
    const [stats, health] = await Promise.all([
      getPlatformStats(),
      checkDatabaseHealth(),
    ]);

    res.render('pages/about', {
      title: 'About — DummyJSON Clone Architecture & Stack',
      description: 'Learn how DummyJSON Clone is architected with Node.js, Express, native MongoDB driver, EJS, and Vercel.',
      baseUrl,
      activeNav: 'about',
      stats,
      health,
      developerInfo: {
        name: '[Your Name]',
        role: 'Full-Stack Developer & API Architect',
        portfolioUrl: 'https://your-portfolio-url.example.com',
        githubUrl: 'https://github.com/your-username/dummyjson-clone',
      },
    });
  } catch (error) {
    next(error);
  }
});

router.get('/docs', async (req, res, next) => {
  try {
    const baseUrl = resolveBaseUrl(req);
    const [stats, health, samples] = await Promise.all([
      getPlatformStats(),
      checkDatabaseHealth(),
      getSampleDocuments(),
    ]);

    const docs = buildDocsModel(baseUrl, stats, samples);

    res.render('pages/docs', {
      title: 'API Documentation — DummyJSON Clone',
      description: 'Complete interactive REST API documentation with live MongoDB testing playground for Posts, Products, Users, and Recipes.',
      baseUrl,
      activeNav: 'docs',
      stats,
      health,
      docs,
      defaultLimit: DEFAULT_LIMIT,
      maxLimit: MAX_LIMIT,
    });
  } catch (error) {
    next(error);
  }
});

// Optional helper route for seed verification in development if needed
router.post('/api/seed-preview', async (_req, res, next) => {
  try {
    if (process.env.NODE_ENV === 'production') {
      return res.status(403).json({ message: 'Seeding endpoint disabled in production', status: 403 });
    }
    const db = await getDb();
    const summary = await seedAllCollections(db);
    return res.status(200).json({ message: 'Seeded successfully', summary });
  } catch (error) {
    next(error);
  }
});

export default router;
