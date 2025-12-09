// ==========================================
// CONFIGURACIÓN - Play Card
// ==========================================

// Credenciales de administrador
var adminUsername = 'admin';
var adminPassword = 'admin123';

// Configuración de la tienda
var storeName = 'Play Card';
var currency = 'MXN $';
var taxRate = 0.16; // 16% IVA

// Categorías disponibles
var categories = [
  { id: 'gaming', name: 'Gaming' },
  { id: 'streaming', name: 'Streaming' },
  { id: 'shopping', name: 'Shopping' },
  { id: 'music', name: 'Música' },
  { id: 'apps', name: 'Apps' }
];

// Productos iniciales
var initialProducts = [
  {
    id: 'gp-200',
    name: 'Google Play $200',
    category: 'apps',
    price: 200,
    description: 'Tarjeta de regalo de Google Play por $200 MXN. Úsala para comprar apps, juegos, películas, música y más.',
    icon: '🎮',
    stock: 100,
    featured: true
  },
  {
    id: 'gp-500',
    name: 'Google Play $500',
    category: 'apps',
    price: 500,
    description: 'Tarjeta de regalo de Google Play por $500 MXN. Úsala para comprar apps, juegos, películas, música y más.',
    icon: '🎮',
    stock: 100,
    featured: true
  },
  {
    id: 'gp-1000',
    name: 'Google Play $1000',
    category: 'apps',
    price: 1000,
    description: 'Tarjeta de regalo de Google Play por $1000 MXN. El regalo perfecto para gamers y amantes de las apps.',
    icon: '🎮',
    stock: 100,
    featured: false
  },
  {
    id: 'ns-100',
    name: 'Nintendo eShop $100',
    category: 'gaming',
    price: 100,
    description: 'Tarjeta de Nintendo eShop por $100 MXN. Compra juegos digitales para Nintendo Switch y más.',
    icon: '🕹️',
    stock: 75,
    featured: true
  },
  {
    id: 'ns-500',
    name: 'Nintendo eShop $500',
    category: 'gaming',
    price: 500,
    description: 'Tarjeta de Nintendo eShop por $500 MXN. Ideal para comprar algunos juegos.',
    icon: '🕹️',
    stock: 75,
    featured: false
  },
  {
    id: 'ns-1000',
    name: 'Nintendo eShop $1000',
    category: 'gaming',
    price: 1000,
    description: 'Tarjeta de Nintendo eShop por $1000 MXN. Perfecta para los fanáticos de Nintendo.',
    icon: '🕹️',
    stock: 75,
    featured: true
  },
  {
    id: 'apple-200',
    name: 'Apple Gift Card $200',
    category: 'apps',
    price: 200,
    description: 'Tarjeta de regalo de Apple por $200 MXN. Úsala en App Store, iTunes y más.',
    icon: '🍎',
    stock: 90,
    featured: false
  },
  {
    id: 'apple-500',
    name: 'Apple Gift Card $500',
    category: 'apps',
    price: 500,
    description: 'Tarjeta de regalo de Apple por $500 MXN. Perfecta para compritas.',
    icon: '🍎',
    stock: 90,
    featured: true
  },
  {
    id: 'apple-1000',
    name: 'Apple Gift Card $1000',
    category: 'apps',
    price: 1000,
    description: 'Tarjeta de regalo de Apple por $1000 MXN. El regalo perfecto para usuarios de iPhone.',
    icon: '🍎',
    stock: 90,
    featured: false
  },
  {
    id: 'spotify-in',
    name: 'Spotify Individual $150',
    category: 'music',
    price: 150,
    description: 'Tarjeta de Spotify Premium por $150 MXN. 1 mes de música sin anuncios.',
    icon: '🎵',
    stock: 150,
    featured: false
  },
  {
    id: 'spotify-duo',
    name: 'Spotify Duo $200',
    category: 'music',
    price: 200,
    description: 'Tarjeta de Spotify Premium por $200 MXN. 1 mes de Spotify para dos cuentas.',
    icon: '🎵',
    stock: 150,
    featured: true
  },
  {
    id: 'spotify-fam',
    name: 'Spotify Familiar $250',
    category: 'music',
    price: 250,
    description: 'Tarjeta de Spotify Premium por $250 MXN. 1 mes de Spotify hasta para 6 cuentas.',
    icon: '🎵',
    stock: 150,
    featured: true
  },
  {
    id: 'netflix-300',
    name: 'Netflix Gift Card $300',
    category: 'streaming',
    price: 300,
    description: 'Tarjeta de regalo de Netflix por $300 MXN. Regalo ideal para fanáticos.',
    icon: '📺',
    stock: 120,
    featured: false
  },
  {
    id: 'netflix-500',
    name: 'Netflix Gift Card $500',
    category: 'streaming',
    price: 500,
    description: 'Tarjeta de regalo de Netflix por $500 MXN. Perfecta para fanáticos del Streaming .',
    icon: '📺',
    stock: 120,
    featured: true
  },
  {
    id: 'netflix-1000',
    name: 'Netflix Gift Card $1000',
    category: 'streaming',
    price: 1000,
    description: 'Tarjeta de regalo de Netflix por $1000 MXN. Perfecta para fanáticos de las series .',
    icon: '📺',
    stock: 120,
    featured: true
  },
  {
    id: 'amazon-300',
    name: 'Amazon Gift Card $300',
    category: 'shopping',
    price: 300,
    description: 'Tarjeta de regalo de Amazon por $300 MXN. Para compras pequeñas.',
    icon: '📦',
    stock: 200,
    featured: true
  },
  {
    id: 'amazon-500',
    name: 'Amazon Gift Card $500',
    category: 'shopping',
    price: 500,
    description: 'Tarjeta de regalo de Amazon por $500 MXN. Compra tu producto favorito.',
    icon: '📦',
    stock: 200,
    featured: false
  },
  {
    id: 'amazon-1000',
    name: 'Amazon Gift Card $1000',
    category: 'shopping',
    price: 1000,
    description: 'Tarjeta de regalo de Amazon por $1000 MXN. Para que te consientas.',
    icon: '📦',
    stock: 200,
    featured: false
  },
  {
    id: 'steam-400',
    name: 'Steam Wallet $400',
    category: 'gaming',
    price: 400,
    description: 'Tarjeta Steam Wallet por $400 MXN. Accede a miles de juegos para PC.',
    icon: '👾',
    stock: 100,
    featured: true
  },
  {
    id: 'steam-1000',
    name: 'Steam Wallet $1000',
    category: 'gaming',
    price: 1000,
    description: 'Tarjeta Steam Wallet por $1000 MXN. La mejor plataforma de gaming para PC.',
    icon: '👾',
    stock: 100,
    featured: false
  }
];
