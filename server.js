import 'dotenv/config';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

import { connectToDatabase } from './config/db.js';
import apiRoutes from './routes/apiRoutes.js';
import pageRoutes from './routes/pageRoutes.js';
import { notFoundHandler } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Trust proxy headers from Vercel and reverse proxies for accurate protocol/host and rate limiting
app.set('trust proxy', 1);

// Configure EJS view engine with absolute path for local and Vercel serverless compatibility
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Security headers (frameguard disabled so preview iframes can embed documentation cleanly)
app.use(
  helmet({
    frameguard: false,
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// Public read-only CORS configuration for mock API consumers
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'HEAD', 'OPTIONS'],
  })
);

// Body parsing with strict size limits
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: false, limit: '16kb' }));

// Static assets (CSS, client JS, images)
app.use(
  express.static(path.join(__dirname, 'public'), {
    maxAge: process.env.NODE_ENV === 'production' ? '1d' : 0,
  })
);

// Rate limiter for API endpoints
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: Number(process.env.RATE_LIMIT_MAX) || 300,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      message: 'Too many API requests from this IP. Please try again later.',
      status: 429,
    });
  },
});

app.use('/api', apiLimiter);

// Routes
app.use('/api', apiRoutes);
app.use('/', pageRoutes);

// 404 & Centralized Error Handlers
app.use(notFoundHandler);
app.use(errorHandler);

// Start HTTP server only when executed directly (not when imported by Vercel or test suites)
const isMainModule =
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMainModule && process.env.VERCEL !== '1') {
  const port =
    process.env.PORT && process.env.PORT !== process.env.NGINX_PORT
      ? Number(process.env.PORT)
      : Number(process.env.DEFAULT_APP_PORT) || 3000;

  // Warm up MongoDB connection on boot without crashing the server if DB is temporarily unreachable
  connectToDatabase()
    .then(() => {
      console.log('[db] Connected to MongoDB successfully');
    })
    .catch((err) => {
      console.warn('[db] Initial connection warning:', err.message);
    });

  app.listen(port, '0.0.0.0', () => {
    console.log(`[server] DummyJSON Clone running on http://0.0.0.0:${port}`);
  });
}

export default app;
