const POST_TOPICS = [
  {
    title: 'Designing Resilient REST APIs with Express and Native MongoDB Drivers',
    tags: ['architecture', 'nodejs', 'mongodb'],
    body: 'Building predictable HTTP interfaces starts with clean separation between routing, validation, and database access. Using the native MongoDB driver keeps connection pooling transparent and avoids unnecessary abstraction overhead.',
  },
  {
    title: 'Why Cursor and Offset Pagination Matter for High-Volume Endpoints',
    tags: ['pagination', 'performance', 'backend'],
    body: 'Offset pagination with limit and skip parameters gives frontend engineers intuitive page controls for dashboards and tables. Enforcing sensible maximum bounds protects database read latency under heavy traffic.',
  },
  {
    title: 'Server-Side Rendering with EJS in Modern Developer Portals',
    tags: ['ejs', 'ssr', 'web'],
    body: 'Server-rendered documentation pages load fast, remain accessible without heavy client bundles, and let you inject live platform metrics directly into HTML responses before sending them over the wire.',
  },
  {
    title: 'Structuring Consistent JSON Error Payloads Across Microservices',
    tags: ['errors', 'rest', 'standards'],
    body: 'Returning uniform error shapes with descriptive messages and explicit HTTP status codes simplifies client-side debugging. Consumers can parse failures reliably without inspecting unstructured text.',
  },
  {
    title: 'Optimizing Serverless Database Connections on Vercel',
    tags: ['vercel', 'serverless', 'mongodb'],
    body: 'Caching the MongoClient instance across warm serverless invocations eliminates repeated TCP handshakes and TLS negotiation, keeping cold-to-warm response times snappy.',
  },
  {
    title: 'Implementing Rate Limiting and Security Headers for Public Mock APIs',
    tags: ['security', 'helmet', 'express'],
    body: 'Even read-only public mock APIs benefit from Helmet security headers, strict JSON payload limits, and per-IP rate limiting to guard against accidental client infinite loops.',
  },
  {
    title: 'Modeling Rich E-Commerce Catalogs for Frontend Prototyping',
    tags: ['ecommerce', 'prototyping', 'json'],
    body: 'Realistic mock product datasets featuring pricing, discounts, SKUs, and stock thresholds help UI engineers test edge cases like out-of-stock badges and currency formatting early.',
  },
  {
    title: 'Validating Numeric Route Parameters Without Leaking Stack Traces',
    tags: ['validation', 'security', 'api'],
    body: 'Parsing route IDs strictly as positive integers before querying MongoDB prevents operator injection and ensures non-numeric paths immediately yield clear 400 validation responses.',
  },
  {
    title: 'Building Interactive API Playgrounds Directly Inside Documentation',
    tags: ['docs', 'dx', 'fetch'],
    body: 'Allowing developers to tweak query parameters and fire live fetch requests from the browser turns static reference pages into an immediate hands-on verification workflow.',
  },
  {
    title: 'Indexing Numeric Identifiers in MongoDB Collections',
    tags: ['mongodb', 'indexes', 'database'],
    body: 'Adding unique ascending indexes on numeric id fields ensures single-item lookups like /api/posts/42 execute in constant-logarithmic time regardless of collection size.',
  },
  {
    title: 'Graceful Degradation When Database Dependencies Are Unavailable',
    tags: ['reliability', 'healthcheck', 'devops'],
    body: 'Health endpoints should verify live database connectivity via a ping command rather than returning static 200 OK payloads, giving load balancers and engineers accurate operational signals.',
  },
  {
    title: 'Using Deterministic Seed Scripts for Reproducible Test Environments',
    tags: ['testing', 'seeding', 'ci'],
    body: 'Idempotent upsert-based seed scripts allow teams to re-run database initialization safely across local machines and staging clusters without duplicating records.',
  },
];

const PRODUCT_CATALOG = [
  { title: 'Studio Mechanical Keyboard 75%', category: 'electronics', brand: 'Keycraft', price: 149.99, description: 'Compact 75% hot-swappable mechanical keyboard with anodized aluminum frame and tactile switches.' },
  { title: 'UltraWide 34-Inch Curved Monitor', category: 'electronics', brand: 'ViewCore', price: 549.0, description: 'WQHD IPS curved display with USB-C 90W power delivery and factory color calibration.' },
  { title: 'Noise-Canceling Wireless Headphones', category: 'audio', brand: 'Sonique', price: 229.5, description: 'Closed-back Bluetooth 5.3 headphones with adaptive active noise cancellation and 40-hour battery life.' },
  { title: 'Ergonomic Mesh Task Chair', category: 'furniture', brand: 'PostureLab', price: 389.0, description: 'Breathable woven mesh office chair with synchronized tilt and adjustable 4D armrests.' },
  { title: 'Precision USB-C Condenser Microphone', category: 'audio', brand: 'ClearWave', price: 119.0, description: 'Cardioid studio condenser microphone with integrated pop filter and zero-latency monitoring.' },
  { title: 'Minimalist Oak Standing Desk', category: 'furniture', brand: 'NordDesk', price: 629.0, description: 'Dual-motor height-adjustable desk featuring solid white oak tabletop and quiet cable tray.' },
  { title: 'Modular NVMe Thunderbolt Enclosure', category: 'accessories', brand: 'VoltDrive', price: 89.95, description: 'Tool-free machined aluminum M.2 NVMe enclosure supporting 40Gbps transfer speeds.' },
  { title: 'Smart Pour-Over Coffee Kettle', category: 'kitchen', brand: 'BrewLogic', price: 134.0, description: 'Variable-temperature gooseneck electric kettle with PID thermal stability and brew timer.' },
  { title: 'GaN 140W Multi-Port Charger', category: 'accessories', brand: 'AmpFlow', price: 79.0, description: 'Three-port USB-C PD 3.1 gallium nitride charger capable of powering laptops and tablets simultaneously.' },
  { title: 'Matte Ceramic Desk Lamp', category: 'lighting', brand: 'LumenForm', price: 94.5, description: 'Warm-to-cool stepless dimming LED desk lamp with glare-free optical diffuser.' },
  { title: 'Merino Wool Laptop Sleeve 14"', category: 'accessories', brand: 'CarryFine', price: 58.0, description: 'Water-resistant wool felt sleeve with magnetic closure and microsuede interior lining.' },
  { title: 'Compact Espresso Grinder', category: 'kitchen', brand: 'GrindHaus', price: 249.0, description: '38mm conical steel burr coffee grinder with 60 micro-stepped grind settings.' },
];

const FIRST_NAMES = [
  'Liam', 'Maya', 'Noah', 'Elena', 'Ethan', 'Zara', 'Lucas', 'Amara', 'Oliver', 'Nadia',
  'Julian', 'Sora', 'Marcus', 'Chloe', 'Aarav', 'Clara', 'Daniel', 'Hana', 'Samuel', 'Freya',
  'Owen', 'Lina', 'Victor', 'Tessa', 'Caleb', 'Mina', 'Felix', 'Iris', 'Adrian', 'Sofia',
];

const LAST_NAMES = [
  'Mercer', 'Patel', 'Lindqvist', 'Navarro', 'Okafor', 'Takahashi', 'Kowalski', 'Bennett', 'Alvarez', 'Haddad',
  'Sorensen', 'Kim', 'Vandenberg', 'Costa', 'Bhatia', 'Gallagher', 'Russo', 'Morales', 'Petrov', 'Chen',
];

const CITIES = [
  { city: 'Seattle', state: 'Washington', stateCode: 'WA', postalCode: '98101', country: 'United States' },
  { city: 'Austin', state: 'Texas', stateCode: 'TX', postalCode: '78701', country: 'United States' },
  { city: 'Toronto', state: 'Ontario', stateCode: 'ON', postalCode: 'M5V 2T6', country: 'Canada' },
  { city: 'London', state: 'Greater London', stateCode: 'LDN', postalCode: 'EC2A 4NE', country: 'United Kingdom' },
  { city: 'Berlin', state: 'Berlin', stateCode: 'BE', postalCode: '10117', country: 'Germany' },
  { city: 'Singapore', state: 'Central', stateCode: 'SG', postalCode: '049315', country: 'Singapore' },
];

const DEPARTMENTS = [
  { department: 'Engineering', title: 'Backend Systems Engineer', name: 'CloudCore Labs' },
  { department: 'Product Design', title: 'Staff UX Architect', name: 'Gridline Studio' },
  { department: 'Platform', title: 'Site Reliability Engineer', name: 'Northstar Data' },
  { department: 'Developer Relations', title: 'API Documentation Lead', name: 'SchemaForge' },
  { department: 'Data Science', title: 'Applied ML Engineer', name: 'VectorPeak' },
];

const RECIPE_BASES = [
  {
    name: 'Classic Margherita Flatbread',
    cuisine: 'Italian',
    difficulty: 'Easy',
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
    servings: 4,
    caloriesPerServing: 310,
    mealType: ['Dinner', 'Lunch'],
    tags: ['italian', 'vegetarian', 'baked'],
    ingredients: ['Artisan pizza dough', 'San Marzano tomato sauce', 'Fresh mozzarella', 'Fresh basil leaves', 'Extra virgin olive oil', 'Sea salt'],
    instructions: [
      'Preheat oven and baking stone to 475°F (245°C).',
      'Stretch dough into a thin 12-inch round on parchment paper.',
      'Spread crushed tomato sauce evenly, leaving a half-inch border.',
      'Top with torn mozzarella slices and bake 10–12 minutes until blistered.',
      'Finish with fresh basil leaves, olive oil drizzle, and flaky sea salt.',
    ],
  },
  {
    name: 'Miso Glazed Salmon Rice Bowl',
    cuisine: 'Japanese',
    difficulty: 'Easy',
    prepTimeMinutes: 15,
    cookTimeMinutes: 14,
    servings: 2,
    caloriesPerServing: 520,
    mealType: ['Dinner'],
    tags: ['japanese', 'seafood', 'high-protein'],
    ingredients: ['2 salmon fillets', '2 tbsp white miso paste', '1 tbsp mirin', '1 tsp sesame oil', 'Steamed jasmine rice', 'Pickled cucumber', 'Toasted sesame seeds'],
    instructions: [
      'Whisk miso paste, mirin, and sesame oil in a small bowl.',
      'Brush glaze generously over salmon fillets and marinate 10 minutes.',
      'Broil or pan-sear salmon for 4–5 minutes per side until caramelized.',
      'Serve over warm steamed rice with pickled cucumber and sesame seeds.',
    ],
  },
  {
    name: 'Spiced Chickpea & Spinach Shakshuka',
    cuisine: 'Mediterranean',
    difficulty: 'Easy',
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    servings: 4,
    caloriesPerServing: 290,
    mealType: ['Breakfast', 'Brunch'],
    tags: ['mediterranean', 'vegetarian', 'one-pan'],
    ingredients: ['1 can chickpeas', '1 can diced tomatoes', '2 cups baby spinach', '4 large eggs', '1 tsp smoked paprika', '1 tsp cumin', 'Garlic & olive oil'],
    instructions: [
      'Saute minced garlic with smoked paprika and cumin in olive oil for 1 minute.',
      'Add diced tomatoes and drained chickpeas; simmer 10 minutes until thickened.',
      'Fold in baby spinach until wilted, then make four shallow wells.',
      'Crack eggs into wells, cover skillet, and cook 5–6 minutes until whites set.',
    ],
  },
  {
    name: 'Thai Green Curry with Crispy Tofu',
    cuisine: 'Thai',
    difficulty: 'Medium',
    prepTimeMinutes: 20,
    cookTimeMinutes: 25,
    servings: 4,
    caloriesPerServing: 410,
    mealType: ['Dinner'],
    tags: ['thai', 'vegan', 'spicy'],
    ingredients: ['Firm tofu cubes', '2 tbsp green curry paste', '400ml coconut milk', 'Bamboo shoots', 'Bell pepper', 'Thai basil', 'Jasmine rice'],
    instructions: [
      'Pan-fry pressed tofu cubes until golden and crisp on all sides.',
      'Simmer green curry paste in half the coconut milk until fragrant.',
      'Pour in remaining coconut milk, sliced bell pepper, and bamboo shoots.',
      'Simmer 8 minutes, fold in crispy tofu and Thai basil, and serve with rice.',
    ],
  },
  {
    name: 'Roasted Garlic Herb Lemon Chicken',
    cuisine: 'French',
    difficulty: 'Medium',
    prepTimeMinutes: 15,
    cookTimeMinutes: 40,
    servings: 4,
    caloriesPerServing: 440,
    mealType: ['Dinner'],
    tags: ['french', 'roast', 'gluten-free'],
    ingredients: ['4 bone-in chicken thighs', '1 whole garlic bulb', '1 lemon sliced', 'Fresh rosemary & thyme', '2 tbsp olive oil', 'Black pepper'],
    instructions: [
      'Pat chicken thighs dry and season generously with salt, pepper, and herbs.',
      'Arrange in a cast-iron skillet with halved garlic bulb and lemon slices.',
      'Roast at 425°F (220°C) for 35–40 minutes until skin is crisp and internal temp reaches 165°F.',
      'Rest 5 minutes and spoon pan juices over chicken before serving.',
    ],
  },
  {
    name: 'Charred Corn & Black Bean Tacos',
    cuisine: 'Mexican',
    difficulty: 'Easy',
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
    servings: 3,
    caloriesPerServing: 360,
    mealType: ['Lunch', 'Dinner'],
    tags: ['mexican', 'vegetarian', 'quick'],
    ingredients: ['Corn tortillas', '1.5 cups sweet corn', '1 can black beans', 'Avocado slices', 'Lime juice', 'Cilantro', 'Cotija cheese'],
    instructions: [
      'Char corn kernels in a dry skillet over high heat until lightly blistered.',
      'Warm black beans with cumin, lime juice, and a pinch of salt.',
      'Toast corn tortillas briefly over an open flame or dry griddle.',
      'Assemble tacos with beans, charred corn, avocado, cilantro, and cotija.',
    ],
  },
];

export function generatePosts(count = 120) {
  const posts = [];
  for (let i = 1; i <= count; i += 1) {
    const base = POST_TOPICS[(i - 1) % POST_TOPICS.length];
    const edition = Math.floor((i - 1) / POST_TOPICS.length) + 1;
    const userId = ((i - 1) % 60) + 1;
    posts.push({
      id: i,
      title: edition === 1 ? base.title : `${base.title} (Part ${edition})`,
      body: `${base.body} Benchmark note #${i}: verified against indexed MongoDB collection queries with deterministic pagination support.`,
      tags: [...base.tags],
      reactions: {
        likes: 24 + ((i * 17) % 340),
        dislikes: 1 + ((i * 3) % 18),
      },
      views: 180 + ((i * 73) % 4500),
      userId,
      createdAt: new Date(Date.UTC(2026, 0, 1 + (i % 28), 10, i % 60, 0)).toISOString(),
    });
  }
  return posts;
}

export function generateProducts(count = 120) {
  const products = [];
  const editions = ['Standard', 'Pro', 'Studio', 'Compact', 'Edition II', 'Plus', 'SE', 'Max', 'Lite', 'Air'];
  for (let i = 1; i <= count; i += 1) {
    const base = PRODUCT_CATALOG[(i - 1) % PRODUCT_CATALOG.length];
    const edition = editions[Math.floor((i - 1) / PRODUCT_CATALOG.length) % editions.length];
    const stock = (i * 7) % 85;
    const price = Number((base.price + ((i % 5) * 12.5)).toFixed(2));
    const discountPercentage = Number((5 + ((i * 2.3) % 22)).toFixed(2));
    const rating = Number((3.8 + ((i % 12) * 0.1)).toFixed(2));

    products.push({
      id: i,
      title: i <= PRODUCT_CATALOG.length ? base.title : `${base.title} — ${edition}`,
      description: base.description,
      category: base.category,
      price,
      discountPercentage,
      rating: Math.min(5, rating),
      stock,
      brand: base.brand,
      sku: `DJ-${base.category.slice(0, 3).toUpperCase()}-${String(i).padStart(4, '0')}`,
      tags: [base.category, base.brand.toLowerCase()],
      availabilityStatus: stock > 10 ? 'In Stock' : stock > 0 ? 'Low Stock' : 'Out of Stock',
      returnPolicy: '30 days return policy',
    });
  }
  return products;
}

export function generateUsers(count = 60) {
  const users = [];
  const eyeColors = ['Brown', 'Hazel', 'Blue', 'Green', 'Amber'];
  const hairColors = ['Black', 'Brown', 'Blonde', 'Auburn', 'Chestnut'];
  const hairTypes = ['Straight', 'Wavy', 'Curly', 'Coily'];
  const bloodGroups = ['O+', 'A+', 'B+', 'AB+', 'O-', 'A-'];

  for (let i = 1; i <= count; i += 1) {
    const firstName = FIRST_NAMES[(i - 1) % FIRST_NAMES.length];
    const lastName = LAST_NAMES[(i * 3 - 1) % LAST_NAMES.length];
    const location = CITIES[(i - 1) % CITIES.length];
    const dept = DEPARTMENTS[(i - 1) % DEPARTMENTS.length];
    const username = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}`;
    const birthYear = 1984 + (i % 18);
    const age = 2026 - birthYear;

    users.push({
      id: i,
      firstName,
      lastName,
      age,
      gender: i % 2 === 0 ? 'female' : 'male',
      email: `${username}@example.dev`,
      phone: `+1-555-${String(100 + i).padStart(3, '0')}-${String(1000 + i * 13).slice(0, 4)}`,
      username,
      birthDate: `${birthYear}-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 27) + 1).padStart(2, '0')}`,
      bloodGroup: bloodGroups[i % bloodGroups.length],
      height: 160 + (i % 30),
      weight: 55 + (i % 32),
      eyeColor: eyeColors[i % eyeColors.length],
      hair: {
        color: hairColors[i % hairColors.length],
        type: hairTypes[i % hairTypes.length],
      },
      address: {
        address: `${100 + i * 4} Market Street`,
        city: location.city,
        state: location.state,
        stateCode: location.stateCode,
        postalCode: location.postalCode,
        country: location.country,
      },
      company: {
        department: dept.department,
        name: dept.name,
        title: dept.title,
      },
      role: i <= 3 ? 'admin' : i % 5 === 0 ? 'moderator' : 'user',
    });
  }
  return users;
}

export function generateRecipes(count = 60) {
  const recipes = [];
  const stylePrefixes = ['Homestyle', 'Bistro', 'Weeknight', 'Artisan', 'Chef’s', 'Heritage', 'Coastal', 'Modern', 'Rustic', 'Express'];

  for (let i = 1; i <= count; i += 1) {
    const base = RECIPE_BASES[(i - 1) % RECIPE_BASES.length];
    const cycle = Math.floor((i - 1) / RECIPE_BASES.length);
    const prefix = stylePrefixes[cycle % stylePrefixes.length];
    const rating = Number((4.1 + ((i % 9) * 0.1)).toFixed(1));

    recipes.push({
      id: i,
      name: cycle === 0 ? base.name : `${prefix} ${base.name}`,
      ingredients: [...base.ingredients],
      instructions: [...base.instructions],
      prepTimeMinutes: base.prepTimeMinutes + (cycle % 3) * 5,
      cookTimeMinutes: base.cookTimeMinutes + (cycle % 4) * 3,
      servings: base.servings,
      difficulty: base.difficulty,
      cuisine: base.cuisine,
      caloriesPerServing: base.caloriesPerServing + (cycle % 5) * 15,
      tags: [...base.tags],
      userId: ((i - 1) % 60) + 1,
      rating: Math.min(5, rating),
      reviewCount: 12 + ((i * 11) % 190),
      mealType: [...base.mealType],
    });
  }
  return recipes;
}

/**
 * Idempotently seeds all four collections using bulkWrite upserts keyed on numeric id.
 */
export async function seedAllCollections(db, { reset = false } = {}) {
  const datasets = [
    { name: 'posts', docs: generatePosts(120) },
    { name: 'products', docs: generateProducts(120) },
    { name: 'users', docs: generateUsers(60) },
    { name: 'recipes', docs: generateRecipes(60) },
  ];

  const summary = {};

  for (const { name, docs } of datasets) {
    const collection = db.collection(name);

    if (reset) {
      await collection.deleteMany({});
    }

    const operations = docs.map((doc) => ({
      updateOne: {
        filter: { id: doc.id },
        update: { $set: doc },
        upsert: true,
      },
    }));

    const result = await collection.bulkWrite(operations, { ordered: false });
    const total = await collection.countDocuments();

    summary[name] = {
      inserted: result.upsertedCount,
      updated: result.modifiedCount,
      total,
    };
  }

  return summary;
}
