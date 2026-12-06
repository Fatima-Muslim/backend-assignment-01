<<<<<<< HEAD
# DummyJSON Clone — Mock REST API & Developer Documentation Portal

A production-ready full-stack mock REST API and server-rendered developer documentation portal built with **Node.js**, **Express.js**, **native MongoDB driver (`MongoClient`)**, and **EJS**.

## Features

- **Real MongoDB Persistence**: Uses MongoDB's official `MongoClient` with connection pooling, serverless connection reuse, and unique ascending indexes on numeric `id` fields (no Mongoose).
- **8 RESTful Endpoints**: Paginated collections and single-document lookups for **Posts**, **Products**, **Users**, and **Recipes**.
- **Interactive Documentation (`/docs`)**: DummyJSON-inspired portal with sticky sidebar navigation, live MongoDB-derived sample payloads, syntax highlighting, copy-to-clipboard buttons, and a live **Try It Yourself** API tester.
- **Health & Overview Telemetry**: `GET /api` overview and `GET /api/health` performing an actual `db.command({ ping: 1 })` connectivity check.
- **Production Security**: Helmet headers, CORS, JSON payload limits, per-IP rate limiting, strict query/ID validation, and production-safe error responses.
- **Deployment Ready**: Configured for both local Node.js servers and Vercel serverless deployment.

## Project Structure

```text
dummyjson-clone/
├── config/
│   └── db.js                   # Reusable native MongoClient connection & health checks
├── controllers/
│   ├── postController.js
│   ├── productController.js
│   ├── userController.js
│   ├── recipeController.js
│   └── resourceControllerFactory.js
├── middleware/
│   ├── errorHandler.js         # Centralized JSON & HTML error handler
│   └── notFound.js             # 404 middleware for API and web routes
├── public/
│   ├── css/style.css
│   ├── js/main.js
│   ├── js/docs.js
│   └── images/hero-api.jpg
├── routes/
│   ├── apiRoutes.js
│   ├── pageRoutes.js
│   ├── postRoutes.js
│   ├── productRoutes.js
│   ├── userRoutes.js
│   └── recipeRoutes.js
├── scripts/
│   ├── seed.js                 # Idempotent CLI seed runner
│   └── seedData.js             # Deterministic mock data generators
├── utils/
│   ├── baseUrl.js
│   ├── errors.js
│   └── pagination.js
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   ├── navbar.ejs
│   │   └── footer.ejs
│   └── pages/
│       ├── home.ejs
│       ├── about.ejs
│       ├── docs.ejs
│       └── 404.ejs
├── .env.example
├── package.json
├── server.js
└── vercel.json
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api` | API overview and collection counts |
| `GET` | `/api/health` | Live MongoDB ping & latency status |
| `GET` | `/api/posts` | Paginated posts (`limit`, `skip`) |
| `GET` | `/api/posts/:id` | Single post by numeric ID |
| `GET` | `/api/products` | Paginated products (`limit`, `skip`) |
| `GET` | `/api/products/:id` | Single product by numeric ID |
| `GET` | `/api/users` | Paginated users (`limit`, `skip`) |
| `GET` | `/api/users/:id` | Single user by numeric ID |
| `GET` | `/api/recipes` | Paginated recipes (`limit`, `skip`) |
| `GET` | `/api/recipes/:id` | Single recipe by numeric ID |

### Pagination Parameters

- `limit`: Number of records returned (default `30`, min `1`, max `100`).
- `skip`: Number of records to skip (default `0`, min `0`).

## Local Setup Instructions

1. **Clone the repository and install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your MongoDB connection string:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
   DB_NAME=dummyjson_clone
   NODE_ENV=development
   BASE_URL=http://localhost:5000
   ```

3. **Seed the MongoDB database** (120 posts, 120 products, 60 users, 60 recipes):
   ```bash
   npm run seed
   ```
   *(Running `npm run seed` again performs idempotent upserts without creating duplicate records. Pass `-- --reset` to wipe and re-insert.)*

4. **Start the server**:
   ```bash
   npm run dev
   ```
   Visit `http://localhost:5000` (or `http://localhost:3000` if `PORT` is omitted).

## MongoDB Atlas Configuration

1. Create a free M0 cluster in [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Under **Database Access**, create a database user with `readWrite` privileges on `dummyjson_clone`.
3. Under **Network Access**, add your local IP or `0.0.0.0/0` (for serverless Vercel deployments).
4. Copy the Node.js connection string (`mongodb+srv://...`) into `MONGODB_URI`.
5. Run `MONGODB_URI="your_atlas_uri" npm run seed` once from your machine to populate Atlas.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add the following **Environment Variables** in Vercel Project Settings:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `DB_NAME`: `dummyjson_clone`
   - `NODE_ENV`: `production`
4. Deploy. `vercel.json` automatically bundles `views/**` and `public/**` alongside `server.js` and reuses cached `MongoClient` connections across invocations.
# backend-assignment-01
=======
>>>>>>> a58a29ad3b527504d60993ce7f425349311b15c1
# backend-assignment-01
